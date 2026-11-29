import type {
  Carrier,
  ContentType,
  Lot,
  OrderStatus,
  PaymentStatus,
} from "@/domain";

export const orderLabels: Record<OrderStatus, string> = {
  ready_to_pack: "พร้อมแพ็ก",
  awaiting_payment: "รอชำระ",
  awaiting_handoff: "รอส่งมอบ",
  shipped: "ส่งมอบแล้ว",
};
export const paymentLabels: Record<PaymentStatus, string> = {
  verified: "ยืนยันแล้ว",
  pending: "รอยืนยัน",
  review: "ยอดไม่ตรง",
};
export const contentTypes: Record<ContentType, string> = {
  page: "หน้าเว็บ",
  article: "บทความ",
  product_story: "เรื่องราวสินค้า",
};
export const carriers: Record<Carrier, string> = {
  thailand_post: "ไปรษณีย์ไทย",
  flash: "Flash Express",
  store_courier: "ทีมจัดส่งของร้าน",
};

const formatter = new Intl.NumberFormat("th-TH");
const currencyFormatter = new Intl.NumberFormat("th-TH", {
  style: "currency",
  currency: "THB",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
const dateFormatter = new Intl.DateTimeFormat("th-TH", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
export const count = (n: number) => formatter.format(n);
export const thb = (n: number) => currencyFormatter.format(n);
export const displayDate = (date: string) =>
  dateFormatter.format(new Date(date + "T00:00:00Z"));
export const includes = (query: string, ...parts: string[]) =>
  parts
    .join(" ")
    .toLocaleLowerCase()
    .includes(query.trim().toLocaleLowerCase());
export function recentDate(anchor: string, days: number): string {
  const date = new Date(anchor + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() - days + 1);
  return date.toISOString().slice(0, 10);
}

export function isExpiringLot(lot: Lot, referenceDate: string) {
  const daysLeft =
    (Date.parse(lot.expiresOn) - Date.parse(referenceDate)) / 86400000;
  return lot.remaining > 0 && daysLeft >= 0 && daysLeft <= 60;
}
