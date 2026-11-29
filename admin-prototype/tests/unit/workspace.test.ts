import { describe, expect, it } from "vitest";
import { demoDailyMetrics } from "@/features/reports/demo-metrics";
import { fixtureDate } from "@/fixtures";
import { promotionDraftSchema, siteSettingsSchema } from "@/lib/demo-schemas";
import { adapter } from "@/mock-adapter";

describe("demo working rules", () => {
  it("reports both invalid percentage and out-of-order campaign dates", () => {
    const result = promotionDraftSchema.safeParse({
      name: "Demo",
      code: "demo_10",
      kind: "percentage",
      value: 101,
      minimumThb: 0,
      startsOn: "2026-12-05",
      endsOn: "2026-12-01",
    });
    expect(result.error?.issues.map((issue) => issue.path.join("."))).toEqual([
      "value",
      "endsOn",
    ]);
  });

  it("validates a draft contact email", async () => {
    const { siteSettings } = await adapter.loadWorkspace();
    expect(
      siteSettingsSchema.safeParse({
        ...siteSettings,
        conciergeEmail: "broken",
      }).success,
    ).toBe(false);
  });

  it("counts all orders in the date window and totals only matched payments", async () => {
    const { orders } = await adapter.loadWorkspace();
    const source = orders.slice(0, 3);
    const result = demoDailyMetrics(
      [
        {
          ...source[0],
          placedOn: "2026-11-23",
          paymentStatus: "verified",
          amountThb: 3000.01,
        },
        {
          ...source[1],
          placedOn: "2026-11-29",
          paymentStatus: "pending",
          amountThb: 8000,
        },
        {
          ...source[2],
          placedOn: "2026-11-22",
          paymentStatus: "verified",
          amountThb: 9000,
        },
      ],
      fixtureDate,
      7,
    );
    expect(result.daily).toHaveLength(7);
    expect(result.totals).toEqual({
      orders: 2,
      verified: 1,
      verifiedThb: 3000.01,
      averageThb: 3000.01,
    });
  });

  it("requires packing and tracking and records a single handoff", async () => {
    const id = "sample-order-1048";
    const handoff = {
      carrier: "thailand_post",
      handedOffOn: fixtureDate,
    } as const;
    await expect(adapter.recordHandoff(id, handoff)).rejects.toThrow();
    await adapter.recordPacking(id);
    await expect(adapter.recordHandoff(id, handoff)).rejects.toThrow();
    await adapter.saveTracking(id, "DEMO-E2E-1048");
    await expect(
      adapter.recordHandoff(id, { ...handoff, handedOffOn: "2026-11-28" }),
    ).rejects.toThrow();
    await expect(adapter.recordHandoff(id, handoff)).resolves.toMatchObject({
      status: "shipped",
      handoff,
    });
    await expect(adapter.recordHandoff(id, handoff)).rejects.toThrow();
  });
});

it("rejects blank notes and stores a trimmed follow-up note on the selected customer only", async () => {
  const id = "demo-customer-01";
  await expect(adapter.addCustomerNote(id, "   ")).rejects.toThrow();
  await expect(
    adapter.addCustomerNote("not-in-workspace", "demo"),
  ).rejects.toThrow();
  const note = await adapter.addCustomerNote(id, "  ยืนยันชื่อผู้รับ  ");
  const { customers } = await adapter.loadWorkspace();
  expect(note.body).toBe("ยืนยันชื่อผู้รับ");
  expect(customers.find((customer) => customer.id === id)?.notes[0]).toEqual(
    note,
  );
  expect(
    customers.find((customer) => customer.id !== id)?.notes,
  ).not.toContainEqual(note);
});
