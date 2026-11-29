import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("shows all 15 menus and opens every section", async ({ page }) => {
  const menus = [
    ["ภาพรวมงาน", "ภาพรวมงาน"],
    ["เริ่มต้นใช้งาน", "เริ่มต้นใช้งาน"],
    ["คำสั่งซื้อ", "คำสั่งซื้อทั้งหมด"],
    ["สินค้า", "สินค้า"],
    ["ลูกค้า", "ลูกค้า"],
    ["โปรโมชัน", "โปรโมชัน"],
    ["สต็อกและล็อต", "สต็อกและล็อต"],
    ["จัดส่ง", "จัดส่ง"],
    ["การชำระเงิน", "การชำระเงิน"],
    ["รายงาน", "รายงานร้านค้า"],
    ["งานเว็บไซต์", "จัดการเว็บไซต์"],
    ["เนื้อหา", "เนื้อหา"],
    ["สถานที่และเลานจ์", "สถานที่และเลานจ์"],
    ["คลังสื่อ", "คลังสื่อ"],
    ["ตั้งค่าเว็บไซต์", "ตั้งค่าเว็บไซต์"],
  ];
  await page.goto("/");
  await expect(page.getByText("ข้อมูลจำลอง", { exact: true })).toHaveCount(0);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  const sidebar = page.locator("[data-slot=sidebar]");
  for (const [menu, heading] of menus) {
    const link = sidebar.getByRole("link", { name: menu, exact: true });
    await expect(link).toBeVisible();
    await link.click();
    await expect(
      page.getByRole("heading", { name: heading, level: 1, exact: true }),
    ).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("packs an order, saves tracking, and records handoff", async ({
  page,
}) => {
  await page.goto("/#today");
  await page.getByRole("link", { name: "MR-1048", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "คำสั่งซื้อ MR-1048" }),
  ).toBeVisible();
  for (const label of ["สถานะคำสั่งซื้อ", "การชำระเงิน", "คลัง / จัดส่ง"]) {
    await expect(
      page.locator("dl").getByText(label, { exact: true }),
    ).toBeVisible();
  }
  await page.getByRole("button", { name: "บันทึกการแพ็ก" }).click();
  await page.getByRole("button", { name: "ยืนยันแพ็กเสร็จ" }).click();
  await page.getByRole("button", { name: "บันทึกเลขพัสดุ" }).click();
  const sheet = page.getByRole("dialog");
  await sheet.getByLabel("เลขพัสดุ").fill("DEMO-TH-1048");
  await sheet.getByRole("button", { name: "บันทึกเลขพัสดุ" }).click();
  await page.getByRole("button", { name: "ยืนยันส่งมอบ", exact: true }).click();
  await sheet.getByRole("button", { name: "ยืนยันส่งมอบในเดโม" }).click();
  await expect(
    page.locator("dl").getByText("ส่งมอบแล้ว", { exact: true }),
  ).toBeVisible();
  await expect(page.locator("#admin-main")).toBeFocused();
  await page.goto("/#shipping");
  await page.getByText("ส่งมอบแล้ว", { exact: true }).click();
  await expect(page.getByRole("row", { name: /MR-1048/ })).toContainText(
    "DEMO-TH-1048",
  );
});

test("filters orders and validates then saves a promotion draft", async ({
  page,
}) => {
  await page.goto("/#orders");
  const orderTable = page.getByRole("region", { name: "ตารางคำสั่งซื้อทั้งหมด" });
  await page
    .getByRole("searchbox", { name: "ค้นหาเลขคำสั่งซื้อหรือผู้รับ" })
    .fill("MR-1047");
  await expect(orderTable.getByRole("link", { name: "MR-1047" })).toBeVisible();
  await expect(orderTable.getByRole("link", { name: "MR-1048" })).toHaveCount(
    0,
  );
  await page.getByRole("button", { name: "ล้างตัวกรอง" }).click();
  await expect(orderTable.getByRole("link", { name: "MR-1048" })).toBeVisible();
  await page.getByRole("link", { name: "โปรโมชัน", exact: true }).click();
  await page.getByRole("button", { name: "สร้างโปรโมชันร่าง" }).click();
  const sheet = page.getByRole("dialog");
  await sheet.getByLabel("ชื่อโปรโมชัน").fill("แคมเปญทดสอบ");
  await sheet.getByLabel("รหัสส่วนลด").fill("DEMO-E2E");
  await sheet.getByLabel("ค่าส่วนลด").fill("101");
  await sheet.getByRole("button", { name: "บันทึกโปรโมชันร่าง" }).click();
  await expect(sheet.getByText("ส่วนลดเปอร์เซ็นต์ต้องไม่เกิน 100%")).toBeVisible();
  await sheet.getByLabel("ค่าส่วนลด").fill("12");
  await sheet.getByRole("button", { name: "บันทึกโปรโมชันร่าง" }).click();
  await expect(page.getByRole("row", { name: /แคมเปญทดสอบ/ })).toContainText(
    "DEMO-E2E",
  );
});

test("protects unsaved website settings and shows the report data table", async ({
  page,
}) => {
  await page.goto("/#site");
  const name = page.getByLabel("ชื่อเว็บไซต์ภาษาไทย");
  await name.fill("ชื่อจากเดโม");
  await expect(page.getByText("มีการเปลี่ยนแปลงที่ยังไม่บันทึก")).toBeVisible();
  const confirmText = page.waitForEvent("dialog").then(async (dialog) => {
    const message = dialog.message();
    await dialog.dismiss();
    return message;
  });
  await page.getByRole("link", { name: "รายงาน", exact: true }).click();
  expect(await confirmText).toContain("ยังไม่ได้บันทึก");
  await expect(name).toHaveValue("ชื่อจากเดโม");
  await page.getByRole("button", { name: "บันทึกร่าง" }).click();
  await expect(page.getByRole("button", { name: "บันทึกร่าง" })).toBeDisabled();
  await page.getByRole("link", { name: "รายงาน", exact: true }).click();
  await page.getByText("ดูข้อมูลรายวันแบบตาราง").click();
  const rows = page
    .getByRole("table", { name: "ยอดชำระรายวัน" })
    .getByRole("row");
  await expect(rows).toHaveCount(8);
  await page.getByText("30 วัน", { exact: true }).click();
  await expect(rows).toHaveCount(31);
});

test("keeps page width usable at 360 through 1440 px and supports the mobile menu", async ({
  page,
}) => {
  await page.goto("/#today");
  for (const width of [360, 720, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(
      page.getByRole("heading", { name: "ภาพรวมงาน" }),
    ).toBeVisible();
    await expect
      .poll(
        () =>
          page.evaluate(() => ({
            width: document.documentElement.scrollWidth,
            overflowers:
              document.documentElement.scrollWidth > window.innerWidth
                ? [...document.querySelectorAll("body *")]
                    .filter(
                      (x) =>
                        !x.closest(".data-overflow") &&
                        x.getBoundingClientRect().right > window.innerWidth + 4,
                    )
                    .slice(0, 10)
                    .map((x) => [
                      x.tagName,
                      x.getAttribute("class"),
                      Math.round(x.getBoundingClientRect().right),
                    ])
                : [],
          })),
        "viewport " + width,
      )
      .toEqual({ width, overflowers: [] });
  }
  await page.setViewportSize({ width: 360, height: 820 });
  await page.getByRole("button", { name: "เปิดหรือย่อเมนู" }).click();
  const sheet = page.getByRole("dialog", { name: "เมนูหลังบ้าน" });
  await expect(
    sheet.getByRole("link", { name: "คำสั่งซื้อ", exact: true }),
  ).toBeVisible();
  await sheet.getByRole("link", { name: "คำสั่งซื้อ", exact: true }).click();
  await expect(sheet).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "คำสั่งซื้อทั้งหมด" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "MR-1048", exact: true }).click();
  const detail = page.getByRole("table", { name: "รายการสินค้าในคำสั่งซื้อ" });
  const quantity = detail.getByRole("columnheader", { name: "จำนวน" });
  await expect(quantity).toBeVisible();
  expect(
    await quantity.evaluate((node) => node.getBoundingClientRect().right),
  ).toBeLessThan(360);
});

test("checks accessibility on core screens and the promotion editor", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const hash of [
    "today",
    "orders",
    "orders/sample-order-1048",
    "reports",
    "start",
    "cms",
    "customers/demo-customer-01",
    "site",
    "promotions",
  ]) {
    await page.goto("/#" + hash);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    if (hash === "promotions") {
      await page.getByRole("button", { name: "สร้างโปรโมชันร่าง" }).click();
      await expect(
        page.getByRole("dialog", { name: "สร้างโปรโมชันร่าง" }),
      ).toBeVisible();
    }
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"])
      .analyze();
    expect(
      violations.map(({ id, nodes }) => ({
        id,
        targets: nodes.map((node) => node.target),
      })),
      hash,
    ).toEqual([]);
  }
});

test("opens focused exceptions and receives a lot from the stock workspace", async ({
  page,
}) => {
  await page.goto("/#today");
  await page.getByRole("link", { name: /ยอดชำระไม่ตรง/ }).click();
  const paymentTable = page.getByRole("table", { name: "ตารางการชำระเงิน" });
  await expect(paymentTable.getByRole("row")).toHaveCount(2);
  await expect(paymentTable.getByText("ยอดไม่ตรง")).toBeVisible();
  await page.getByRole("link", { name: "ภาพรวมงาน", exact: true }).click();
  await page.getByRole("link", { name: /ล็อตใกล้หมดอายุ/ }).click();
  await expect(
    page.getByRole("heading", { name: "ล็อตใกล้หมดอายุ" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "ล้างตัวกรอง" }).click();
  await page.getByRole("button", { name: "รับล็อตสินค้า" }).click();
  const sheet = page.getByRole("dialog", { name: "รับล็อตสินค้า" });
  await sheet.getByRole("combobox", { name: "สินค้า / SKU" }).click();
  await page.getByRole("option", { name: /MARAURA-GIFT-750/ }).click();
  await sheet.getByLabel("เลขล็อต").fill("DEMO-LOT-01");
  await sheet.getByLabel("จำนวนรับเข้า").fill("6");
  await sheet.getByLabel("วันหมดอายุ").fill("2027-02-25");
  await sheet.getByRole("button", { name: "บันทึกรับล็อต" }).click();
  const row = page.getByRole("row", { name: /DEMO-LOT-01/ });
  await expect(row).toBeVisible();
  await expect(row).toHaveAttribute("data-recent", "true");
});

test("opens tasks from the Thai starter page and prepares the right CMS content type", async ({
  page,
}) => {
  await page.goto("/#start");
  await page.getByRole("link", { name: /รับงานคำสั่งซื้อ/ }).click();
  const orders = page.getByRole("table", { name: "ตารางคำสั่งซื้อทั้งหมด" });
  await expect(orders.getByRole("link", { name: "MR-1048" })).toBeVisible();
  await expect(orders.getByRole("link", { name: "MR-1046" })).toHaveCount(0);
  await page.getByRole("link", { name: "งานเว็บไซต์", exact: true }).click();
  await page.getByRole("link", { name: /บทความ/ }).click();
  await page.getByRole("button", { name: "สร้างบทความร่าง" }).click();
  const editor = page.getByRole("dialog");
  await expect(
    editor.getByRole("combobox", { name: "ประเภทเนื้อหา" }),
  ).toHaveText("บทความ");
  await page.keyboard.press("Escape");
  await expect(editor).toBeHidden();
  await page.getByRole("link", { name: "สถานที่และเลานจ์", exact: true }).click();
  await page.getByRole("button", { name: "มาราอูรา เลานจ์ กรุงเทพฯ" }).click();
  await expect(page.getByText("Pathum Wan, Bangkok (sample)")).toBeVisible();
});

test("looks up a customer, reviews orders and addresses, and records a demo note", async ({
  page,
}) => {
  await page.goto("/#customers");
  await page
    .getByRole("searchbox", { name: "ค้นหาชื่อ อีเมล หรือกลุ่มลูกค้า" })
    .fill("ดูแลพิเศษ");
  await page.getByRole("link", { name: "ณิชา วัฒนากุล", exact: true }).click();
  await expect(page.getByRole("heading", { name: "ณิชา วัฒนากุล" })).toBeVisible();
  await expect(page.getByText("ลูกค้าซื้อซ้ำ", { exact: true })).toBeVisible();
  await page
    .getByRole("radiogroup", { name: "ข้อมูลลูกค้า" })
    .getByRole("radio", { name: "คำสั่งซื้อ", exact: true })
    .click();
  await expect(page.getByRole("link", { name: "MR-1048" })).toBeVisible();
  await page.getByRole("radio", { name: "ที่อยู่จัดส่ง", exact: true }).click();
  await expect(page.getByText("ที่อยู่จัดส่งหลัก")).toBeVisible();
  await page.getByRole("radio", { name: "บันทึกติดตาม", exact: true }).click();
  await page.getByRole("button", { name: "บันทึกติดตาม", exact: true }).click();
  await expect(page.getByText("เขียนสิ่งที่ทีมควรรู้ก่อนบันทึก")).toBeVisible();
  await page.getByLabel("สิ่งที่ต้องติดตาม").fill("โทรกลับเพื่อยืนยันชื่อผู้รับ");
  await page.getByRole("button", { name: "บันทึกติดตาม", exact: true }).click();
  await expect(page.getByText("โทรกลับเพื่อยืนยันชื่อผู้รับ")).toBeVisible();
  await page.getByRole("link", { name: "ลูกค้า", exact: true }).last().click();
  await page.getByRole("link", { name: "ณิชา วัฒนากุล", exact: true }).click();
  await page.getByRole("radio", { name: "บันทึกติดตาม", exact: true }).click();
  await expect(page.getByText("โทรกลับเพื่อยืนยันชื่อผู้รับ")).toBeVisible();
});
