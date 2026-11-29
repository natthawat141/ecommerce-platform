import type {
  Customer,
  Lounge,
  Order,
  OrderItem,
  Promotion,
  SiteSettingsDraft,
} from "./domain.js";

const customerRows = [
  ["01", "ณิชา วัฒนากุล", "กรุงเทพฯ", "2026-11-10"],
  ["02", "ธนา ศิริกุล", "เชียงใหม่", "2026-11-29"],
  ["03", "พิมพ์ชนก วงศ์ดี", "กรุงเทพฯ", "2026-10-14"],
  ["04", "กานต์ ภูมิภักดี", "สมุทรปราการ", "2026-11-15"],
  ["05", "รินรดา แสงทอง", "กรุงเทพฯ", "2026-11-08"],
  ["06", "พิมลรัตน์ เตชะ", "นนทบุรี", "2026-11-03"],
  ["07", "วิชญ์ พรชัย", "ชลบุรี", "2026-10-21"],
  ["08", "ศิริพร มั่นคง", "ปทุมธานี", "2026-11-24"],
] as const;
export const customers: Customer[] = customerRows.map(
  ([id, name, city, createdOn]) => ({
    id: "demo-customer-" + id,
    name,
    city,
    createdOn,
    email: "customer-" + id + "@example.invalid",
    accountType: id === "02" || id === "08" ? "guest" : "registered",
    groups:
      id === "01"
        ? ["returning", "concierge"]
        : id === "03"
          ? ["returning"]
          : id === "04"
            ? ["corporate"]
            : [],
    addresses:
      id === "01"
        ? [
            {
              id: "primary",
              label: "ที่อยู่จัดส่งหลัก",
              district: "ปทุมวัน",
              province: city,
              postalCode: "10330",
            },
            {
              id: "office",
              label: "ที่ทำงาน",
              district: "วัฒนา",
              province: city,
              postalCode: "10110",
            },
          ]
        : [],
    notes:
      id === "01"
        ? [
            {
              id: "note-example-01",
              body: "ลูกค้าขอให้ตรวจชื่อผู้รับก่อนส่งชุดของขวัญรอบถัดไป",
              createdOn: "2026-11-20",
            },
          ]
        : [],
  }),
);

const gift = {
  sku: "MARAURA-GIFT-750",
  name: "Herbal Drink Gift Set",
  lotCode: "MR-GIFT-01",
};
const serum = {
  sku: "MARAURA-FS-030",
  name: "Face Serum 30 ml",
  lotCode: "MR-FS-03",
};
const pastRows: {
  no: number;
  day: string;
  customer: number;
  items: OrderItem[];
  total: number;
}[] = [
  {
    no: 1043,
    day: "2026-11-28",
    customer: 5,
    items: [
      { ...gift, quantity: 1 },
      { ...serum, quantity: 1 },
    ],
    total: 7350,
  },
  {
    no: 1042,
    day: "2026-11-27",
    customer: 0,
    items: [{ ...gift, quantity: 2 }],
    total: 7800,
  },
  {
    no: 1041,
    day: "2026-11-26",
    customer: 6,
    items: [{ ...serum, quantity: 1 }],
    total: 3450,
  },
  {
    no: 1040,
    day: "2026-11-25",
    customer: 7,
    items: [{ ...serum, quantity: 2 }],
    total: 6900,
  },
  {
    no: 1039,
    day: "2026-11-24",
    customer: 2,
    items: [{ ...gift, quantity: 1 }],
    total: 3900,
  },
  {
    no: 1038,
    day: "2026-11-22",
    customer: 3,
    items: [
      { ...gift, quantity: 2 },
      { ...serum, quantity: 1 },
    ],
    total: 11250,
  },
  {
    no: 1037,
    day: "2026-11-19",
    customer: 4,
    items: [{ ...gift, quantity: 1 }],
    total: 3900,
  },
  {
    no: 1036,
    day: "2026-11-16",
    customer: 6,
    items: [{ ...serum, quantity: 1 }],
    total: 3450,
  },
  {
    no: 1035,
    day: "2026-11-12",
    customer: 0,
    items: [{ ...gift, quantity: 1 }],
    total: 3900,
  },
  {
    no: 1034,
    day: "2026-11-09",
    customer: 4,
    items: [
      { ...gift, quantity: 1 },
      { ...serum, quantity: 1 },
    ],
    total: 7350,
  },
  {
    no: 1033,
    day: "2026-11-05",
    customer: 5,
    items: [{ ...serum, quantity: 2 }],
    total: 6900,
  },
  {
    no: 1032,
    day: "2026-10-30",
    customer: 6,
    items: [{ ...gift, quantity: 1 }],
    total: 3900,
  },
];
const shortDay = new Intl.DateTimeFormat("th-TH", {
  day: "numeric",
  month: "short",
  timeZone: "Asia/Bangkok",
});
export const historicalOrders: Order[] = pastRows.map((row) => {
  const customer = customers[row.customer];
  return {
    id: "sample-order-" + row.no,
    number: "MR-" + row.no,
    customerId: customer.id,
    recipient: customer.name,
    destination: customer.city,
    date: shortDay.format(new Date(row.day + "T07:00:00Z")) + " · 14:00",
    placedOn: row.day,
    amountThb: row.total,
    paymentStatus: "verified",
    status: "shipped",
    tracking: "DEMO-TH-" + row.no,
    handoff: {
      carrier: row.no % 2 === 0 ? "thailand_post" : "flash",
      handedOffOn: row.day,
    },
    items: row.items,
  };
});

export const promotions: Promotion[] = [
  {
    id: "demo-promo-gift",
    name: "ของขวัญปลายปี",
    code: "GIFT10",
    kind: "percentage",
    value: 10,
    minimumThb: 3900,
    startsOn: "2026-11-20",
    endsOn: "2026-12-31",
    status: "active",
  },
  {
    id: "demo-promo-welcome",
    name: "ส่วนลดสำหรับออเดอร์แรก",
    code: "WELCOME300",
    kind: "fixed",
    value: 300,
    minimumThb: 4500,
    startsOn: "2026-12-01",
    endsOn: "2026-12-31",
    status: "draft",
  },
  {
    id: "demo-promo-boutique",
    name: "เปิดตัวบูติก",
    code: "BOUTIQUE15",
    kind: "percentage",
    value: 15,
    minimumThb: 3900,
    startsOn: "2026-10-01",
    endsOn: "2026-10-31",
    status: "ended",
  },
];

export const siteSettings: SiteSettingsDraft = {
  siteNameTh: "MARAURA เวลเนสและของขวัญ",
  siteNameEn: "MARAURA Wellness & Gifts",
  conciergeEmail: "concierge@example.invalid",
  conciergeLineId: "@maraura-demo",
  defaultMetaDescriptionTh: "สำรวจชุดของขวัญและผลิตภัณฑ์เวลเนสจาก MARAURA",
  defaultMetaDescriptionEn:
    "Discover MARAURA wellness products and gift collections.",
};

export const lounges: Lounge[] = [
  {
    id: "demo-lounge-bangkok",
    nameTh: "มาราอูรา เลานจ์ กรุงเทพฯ",
    nameEn: "MARAURA Lounge Bangkok",
    city: "กรุงเทพฯ",
    addressTh: "ปทุมวัน กรุงเทพฯ (ตัวอย่าง)",
    addressEn: "Pathum Wan, Bangkok (sample)",
    hoursTh: "อังคาร–อาทิตย์ 10:00–19:00 น.",
    hoursEn: "Tue–Sun, 10:00–19:00",
  },
  {
    id: "demo-lounge-chiangmai",
    nameTh: "มาราอูรา เลานจ์ เชียงใหม่",
    nameEn: "MARAURA Lounge Chiang Mai",
    city: "เชียงใหม่",
    addressTh: "เมืองเชียงใหม่ เชียงใหม่ (ตัวอย่าง)",
    addressEn: "Mueang Chiang Mai, Chiang Mai (sample)",
    hoursTh: "พุธ–อาทิตย์ 11:00–18:00 น.",
    hoursEn: "Wed–Sun, 11:00–18:00",
  },
];
