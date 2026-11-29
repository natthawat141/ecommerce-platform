import { z } from "zod";

export const promotionDraftSchema = z
  .object({
    name: z.string().trim().min(1, "กรอกชื่อโปรโมชัน").max(120),
    code: z
      .string()
      .trim()
      .toUpperCase()
      .regex(
        /^[A-Z0-9_-]{2,40}$/,
        "ใช้ตัวอักษร A–Z ตัวเลข ขีดกลาง หรือขีดล่าง 2–40 ตัว",
      ),
    kind: z.enum(["percentage", "fixed"]),
    value: z
      .number({ error: "กรอกส่วนลดเป็นตัวเลข" })
      .min(0.01, "ส่วนลดต้องมากกว่าศูนย์")
      .max(1000000),
    minimumThb: z.number({ error: "กรอกยอดขั้นต่ำ" }).min(0).max(1000000),
    startsOn: z.iso.date({ error: "เลือกวันเริ่มต้น" }),
    endsOn: z.iso.date({ error: "เลือกวันสิ้นสุด" }),
  })
  .superRefine((value, ctx) => {
    if (value.kind === "percentage" && value.value > 100)
      ctx.addIssue({
        code: "custom",
        path: ["value"],
        message: "ส่วนลดเปอร์เซ็นต์ต้องไม่เกิน 100%",
      });
    if (value.endsOn < value.startsOn)
      ctx.addIssue({
        code: "custom",
        path: ["endsOn"],
        message: "วันสิ้นสุดต้องไม่ก่อนวันเริ่มต้น",
      });
  });
export const siteSettingsSchema = z.object({
  siteNameTh: z.string().trim().min(1, "กรอกชื่อเว็บไซต์ภาษาไทย").max(120),
  siteNameEn: z.string().trim().min(1, "กรอกชื่อเว็บไซต์ภาษาอังกฤษ").max(120),
  conciergeEmail: z.email({ error: "กรอกอีเมลให้ถูกต้อง" }).max(254),
  conciergeLineId: z.string().trim().max(50),
  defaultMetaDescriptionTh: z.string().trim().max(300),
  defaultMetaDescriptionEn: z.string().trim().max(300),
});
export const handoffSchema = z.object({
  carrier: z.enum(["thailand_post", "flash", "store_courier"]),
  handedOffOn: z.iso.date({ error: "เลือกวันส่งมอบ" }),
});

export const customerNoteSchema = z
  .string()
  .trim()
  .min(1, "เขียนสิ่งที่ทีมควรรู้ก่อนบันทึก")
  .max(500, "บันทึกได้ไม่เกิน 500 ตัวอักษร");
