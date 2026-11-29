import { eachDayOfInterval, format, parseISO, subDays } from "date-fns";
import type { Order } from "@/domain";

export function demoDailyMetrics(
  orders: Order[],
  anchor: string,
  days: 7 | 30,
) {
  const end = parseISO(anchor);
  const start = subDays(end, days - 1);
  const dateKeys = eachDayOfInterval({ start, end }).map((day) =>
    format(day, "yyyy-MM-dd"),
  );
  const buckets = new Map(
    dateKeys.map((date) => [
      date,
      { date, orders: 0, verified: 0, verifiedSatang: 0 },
    ]),
  );
  for (const order of orders) {
    const bucket = buckets.get(order.placedOn);
    if (!bucket) continue;
    bucket.orders += 1;
    if (order.paymentStatus === "verified") {
      bucket.verified += 1;
      bucket.verifiedSatang += Math.round(order.amountThb * 100);
    }
  }
  const daily = [...buckets.values()].map((row) => ({
    date: row.date,
    orders: row.orders,
    verified: row.verified,
    verifiedThb: row.verifiedSatang / 100,
  }));
  const totals = [...buckets.values()].reduce(
    (acc, row) => ({
      orders: acc.orders + row.orders,
      verified: acc.verified + row.verified,
      satang: acc.satang + row.verifiedSatang,
    }),
    { orders: 0, verified: 0, satang: 0 },
  );
  return {
    start: dateKeys[0],
    end: anchor,
    daily,
    totals: {
      orders: totals.orders,
      verified: totals.verified,
      verifiedThb: totals.satang / 100,
      averageThb: totals.verified
        ? Math.round(totals.satang / totals.verified) / 100
        : null,
    },
  };
}
