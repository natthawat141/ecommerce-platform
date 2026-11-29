import {
  BarChart3,
  Boxes,
  CircleHelp,
  ClipboardList,
  CreditCard,
  FileText,
  Globe,
  Images,
  LayoutDashboard,
  MapPin,
  Package2,
  Tags,
  Truck,
  Users,
} from "lucide-react";
import type { Page } from "@/domain";

export const groups = [
  {
    label: "ร้านค้า",
    items: [
      { id: "today", title: "ภาพรวมงาน", icon: LayoutDashboard },
      { id: "start", title: "เริ่มต้นใช้งาน", icon: CircleHelp },
      { id: "orders", title: "คำสั่งซื้อ", icon: ClipboardList },
      { id: "products", title: "สินค้า", icon: Package2 },
      { id: "customers", title: "ลูกค้า", icon: Users },
      { id: "promotions", title: "โปรโมชัน", icon: Tags },
    ],
  },
  {
    label: "ปฏิบัติการ",
    items: [
      { id: "stock", title: "สต็อกและล็อต", icon: Boxes },
      { id: "shipping", title: "จัดส่ง", icon: Truck },
      { id: "payments", title: "การชำระเงิน", icon: CreditCard },
      { id: "reports", title: "รายงาน", icon: BarChart3 },
    ],
  },
  {
    label: "จัดการเว็บไซต์",
    items: [
      { id: "cms", title: "งานเว็บไซต์", icon: Globe },
      { id: "content", title: "เนื้อหา", icon: FileText },
      { id: "lounges", title: "สถานที่และเลานจ์", icon: MapPin },
      { id: "media", title: "คลังสื่อ", icon: Images },
      { id: "site", title: "ตั้งค่าเว็บไซต์", icon: Globe },
    ],
  },
] as const;
export const navItems = groups.flatMap((group) => [...group.items]);
export function getPage(hash = location.hash): Page {
  const path = hash.slice(1).split(/[/?]/)[0];
  return navItems.find((item) => item.id === path)?.id ?? "today";
}
export function goTo(page: Page) {
  location.hash = page;
}

export function getDetailId(hash: string, page: "orders" | "customers") {
  const [section, id] = hash.slice(1).split("?")[0].split("/");
  if (section !== page || !id) return null;
  try {
    return decodeURIComponent(id);
  } catch {
    return null;
  }
}
