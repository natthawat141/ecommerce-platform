import type { WorkspaceAdapter } from "./domain.js";
import { fixtureDate, fixtures } from "./fixtures.js";
import {
  customerNoteSchema,
  handoffSchema,
  promotionDraftSchema,
  siteSettingsSchema,
} from "./lib/demo-schemas.js";

const state = structuredClone(fixtures);
const copy = <T>(value: T): T => structuredClone(value);
const createId = (category: string) =>
  "sample-" + category + "-" + crypto.randomUUID();

export const adapter: WorkspaceAdapter = {
  async loadWorkspace() {
    return copy(state);
  },
  async addCustomerNote(customerId, body) {
    const customer = state.customers.find((item) => item.id === customerId);
    if (!customer) throw new Error("ไม่พบลูกค้า");
    const note = {
      id: createId("customer-note"),
      body: customerNoteSchema.parse(body),
      createdOn: fixtureDate,
    };
    customer.notes.unshift(note);
    return copy(note);
  },
  async saveProductDraft(id, fields) {
    const existing = state.products.find((item) => item.id === id);
    if (id && !existing) throw new Error("ไม่พบสินค้า กรุณาเปิดรายการใหม่");
    if (existing?.status === "published")
      throw new Error("รายการเผยแพร่แล้ว ดูได้อย่างเดียวในต้นแบบ");
    if (
      state.products.some(
        (item) =>
          item.id !== id &&
          (item.sku === fields.sku || item.handle === fields.handle),
      )
    ) {
      throw new Error("SKU หรือ URL นี้มีอยู่แล้ว");
    }
    const product = {
      ...fields,
      id: existing?.id ?? createId("product"),
      status: "draft" as const,
      image: existing?.image ?? "",
    };
    if (existing) Object.assign(existing, product);
    else state.products.unshift(product);
    return copy(product);
  },
  async receiveLot(fields) {
    if (
      state.lots.some(
        (lot) => lot.sku === fields.sku && lot.code === fields.code,
      )
    )
      throw new Error("SKU นี้มีเลขล็อตดังกล่าวแล้ว");
    if (fields.expiresOn <= fixtureDate)
      throw new Error("วันหมดอายุต้องอยู่หลังวันอ้างอิงของเดโม");
    const lot = {
      ...fields,
      id: createId("lot"),
      remaining: fields.receivedQuantity,
    };
    state.lots.unshift(lot);
    return copy(lot);
  },
  async recordPacking(id) {
    const order = state.orders.find((item) => item.id === id);
    if (
      !order ||
      order.status !== "ready_to_pack" ||
      order.paymentStatus !== "verified" ||
      order.items.some((item) => !item.lotCode)
    ) {
      throw new Error("ออเดอร์ยังไม่พร้อมบันทึกการแพ็ก");
    }
    order.status = "awaiting_handoff";
    return copy(order);
  },
  async saveTracking(id, tracking) {
    const order = state.orders.find((item) => item.id === id);
    if (!order || order.status !== "awaiting_handoff")
      throw new Error("บันทึกเลขพัสดุได้หลังแพ็กเสร็จ");
    order.tracking = tracking;
    return copy(order);
  },
  async recordHandoff(id, input) {
    const handoff = handoffSchema.parse(input);
    const order = state.orders.find((item) => item.id === id);
    if (
      !order ||
      order.status !== "awaiting_handoff" ||
      order.handoff ||
      order.paymentStatus !== "verified" ||
      !order.tracking.trim()
    ) {
      throw new Error("ต้องแพ็กและบันทึกเลขพัสดุก่อนยืนยันส่งมอบ");
    }
    if (
      handoff.handedOffOn < order.placedOn ||
      handoff.handedOffOn > fixtureDate
    )
      throw new Error("วันส่งมอบต้องอยู่ระหว่างวันที่สั่งและวันอ้างอิงของเดโม");
    order.handoff = handoff;
    order.status = "shipped";
    return copy(order);
  },
  async savePromotionDraft(id, input) {
    const fields = promotionDraftSchema.parse(input);
    const existing = state.promotions.find((item) => item.id === id);
    if (id && !existing) throw new Error("ไม่พบโปรโมชัน");
    if (existing && existing.status !== "draft")
      throw new Error("แก้ไขได้เฉพาะโปรโมชันฉบับร่าง");
    if (
      state.promotions.some(
        (item) => item.id !== id && item.code === fields.code,
      )
    )
      throw new Error("รหัสส่วนลดนี้ถูกใช้แล้ว");
    const promotion = {
      ...fields,
      id: existing?.id ?? createId("promotion"),
      status: "draft" as const,
    };
    if (existing) Object.assign(existing, promotion);
    else state.promotions.unshift(promotion);
    return copy(promotion);
  },
  async saveSiteSettingsDraft(input) {
    state.siteSettings = siteSettingsSchema.parse(input);
    return copy(state.siteSettings);
  },
  async saveContentDraft(fields, id) {
    const existing = state.content.find((item) => item.id === id);
    if (id && !existing) throw new Error("ไม่พบเอกสาร กรุณาเปิดรายการใหม่");
    if (existing?.status === "published")
      throw new Error("เอกสารเผยแพร่แล้ว ดูได้อย่างเดียวในต้นแบบ");
    if (
      state.content.some((item) => item.id !== id && item.slug === fields.slug)
    )
      throw new Error("Slug นี้ถูกใช้แล้ว");
    const content = {
      ...fields,
      id: existing?.id ?? createId("content"),
      status: "draft" as const,
      updatedAt: "แก้ไขในเดโม",
    };
    if (existing) Object.assign(existing, content);
    else state.content.unshift(content);
    return copy(content);
  },
  async addMedia(file, alt) {
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 5 * 1024 * 1024
    ) {
      throw new Error("เลือกรูป JPG, PNG หรือ WebP ขนาดไม่เกิน 5 MB");
    }
    const image = {
      id: createId("media"),
      filename: file.name,
      url: URL.createObjectURL(file),
      alt,
    };
    state.media.unshift(image);
    return copy(image);
  },
  async updateMediaAlt(id, alt) {
    const asset = state.media.find((item) => item.id === id);
    if (!asset) throw new Error("ไม่พบรูป กรุณาเปิดคลังสื่อใหม่");
    asset.alt = alt;
    return copy(asset);
  },
};
