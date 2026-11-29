export type Page =
  | "today"
  | "start"
  | "cms"
  | "lounges"
  | "orders"
  | "products"
  | "customers"
  | "promotions"
  | "stock"
  | "shipping"
  | "payments"
  | "reports"
  | "content"
  | "media"
  | "site";
export type OrderStatus =
  "awaiting_payment" | "ready_to_pack" | "awaiting_handoff" | "shipped";
export type PaymentStatus = "pending" | "review" | "verified";
export type ContentStatus = "draft" | "published";
export type ContentType = "page" | "article" | "product_story";
export interface Order {
  id: string;
  number: string;
  customerId: string | null;
  recipient: string;
  destination: string;
  date: string;
  placedOn: string;
  amountThb: number;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  tracking: string;
  handoff: Handoff | null;
  items: OrderItem[];
}
export interface OrderItem {
  sku: string;
  name: string;
  quantity: number;
  lotCode: string | null;
}
export type Carrier = "thailand_post" | "flash" | "store_courier";
export interface Handoff {
  carrier: Carrier;
  handedOffOn: string;
}
export type CustomerGroup = "returning" | "corporate" | "concierge";
export interface CustomerAddress {
  id: string;
  label: string;
  district: string;
  province: string;
  postalCode: string;
}
export interface CustomerNote {
  id: string;
  body: string;
  createdOn: string;
}
export interface Lounge {
  id: string;
  nameTh: string;
  nameEn: string;
  city: string;
  addressTh: string;
  addressEn: string;
  hoursTh: string;
  hoursEn: string;
}
export interface Customer {
  id: string;
  name: string;
  email: string;
  city: string;
  createdOn: string;
  accountType: "registered" | "guest";
  groups: CustomerGroup[];
  addresses: CustomerAddress[];
  notes: CustomerNote[];
}
export interface PromotionDraft {
  name: string;
  code: string;
  kind: "percentage" | "fixed";
  value: number;
  minimumThb: number;
  startsOn: string;
  endsOn: string;
}
export interface Promotion extends PromotionDraft {
  id: string;
  status: "draft" | "active" | "ended";
}
export interface SiteSettingsDraft {
  siteNameTh: string;
  siteNameEn: string;
  conciergeEmail: string;
  conciergeLineId: string;
  defaultMetaDescriptionTh: string;
  defaultMetaDescriptionEn: string;
}
export interface Product {
  id: string;
  name: string;
  sku: string;
  handle: string;
  priceThb: number;
  status: ContentStatus;
  image: string;
}
export interface Stock {
  sku: string;
  product: string;
  location: string;
  onHand: number;
  reserved: number;
}
export interface Lot {
  id: string;
  sku: string;
  code: string;
  receivedQuantity: number;
  remaining: number;
  expiresOn: string;
  location: string;
  status: "sellable" | "on_hold";
}
export interface Content {
  id: string;
  type: ContentType;
  slug: string;
  titleTh: string;
  titleEn: string;
  bodyTh: string;
  bodyEn: string;
  status: ContentStatus;
  imageId: string | null;
  seoTitle: string;
  seoDescription: string;
  commerceSku: string | null;
  updatedAt: string;
}
export interface Medium {
  id: string;
  filename: string;
  url: string;
  alt: string;
}
export interface Payment {
  id: string;
  orderNumber: string;
  reference: string;
  expectedThb: number;
  receivedThb: number | null;
  status: PaymentStatus;
  updatedAt: string;
}
export interface Workspace {
  orders: Order[];
  products: Product[];
  stock: Stock[];
  lots: Lot[];
  content: Content[];
  media: Medium[];
  payments: Payment[];
  customers: Customer[];
  lounges: Lounge[];
  promotions: Promotion[];
  siteSettings: SiteSettingsDraft | null;
}
export interface WorkspaceAdapter {
  loadWorkspace(): Promise<Workspace>;
  addCustomerNote(customerId: string, body: string): Promise<CustomerNote>;
  saveProductDraft(
    id: string | null,
    fields: Pick<Product, "name" | "sku" | "handle" | "priceThb">,
  ): Promise<Product>;
  receiveLot(
    fields: Pick<
      Lot,
      "sku" | "code" | "receivedQuantity" | "expiresOn" | "location" | "status"
    >,
  ): Promise<Lot>;
  recordPacking(id: string): Promise<Order>;
  saveTracking(id: string, tracking: string): Promise<Order>;
  recordHandoff(id: string, handoff: Handoff): Promise<Order>;
  savePromotionDraft(
    id: string | null,
    fields: PromotionDraft,
  ): Promise<Promotion>;
  saveSiteSettingsDraft(fields: SiteSettingsDraft): Promise<SiteSettingsDraft>;
  saveContentDraft(
    fields: Pick<
      Content,
      | "type"
      | "slug"
      | "titleTh"
      | "titleEn"
      | "bodyTh"
      | "bodyEn"
      | "imageId"
      | "seoTitle"
      | "seoDescription"
      | "commerceSku"
    >,
    id: string | null,
  ): Promise<Content>;
  addMedia(file: File, alt: string): Promise<Medium>;
  updateMediaAlt(id: string, alt: string): Promise<Medium>;
}
