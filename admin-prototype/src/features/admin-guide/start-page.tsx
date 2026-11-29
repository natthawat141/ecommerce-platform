import {
  Boxes,
  ClipboardList,
  FilePenLine,
  Images,
  Package2,
  Truck,
  UserRound,
  Users,
} from "lucide-react";
import { PageTitle } from "@/components/admin/common";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QuickLinks, type QuickLink } from "./quick-links";

const operations: QuickLink[] = [
  {
    title: "รับงานคำสั่งซื้อ",
    detail: "เลือกพร้อมแพ็ก เปิดเลขคำสั่งซื้อ แล้วตรวจชื่อผู้รับและรายการสินค้า",
    href: "#orders?stage=ready_to_pack",
    icon: ClipboardList,
  },
  {
    title: "รับสินค้าเข้าคลัง",
    detail: "เลือกสินค้า ใส่เลขล็อต จำนวน และวันหมดอายุ",
    href: "#stock",
    icon: Boxes,
  },
  {
    title: "ส่งสินค้าให้ลูกค้า",
    detail: "เปิดคิวรอส่งมอบ บันทึกเลขพัสดุ แล้วเลือกผู้ขนส่ง",
    href: "#shipping",
    icon: Truck,
  },
  {
    title: "เตรียมสินค้าขึ้นขาย",
    detail: "กรอกชื่อสินค้า รหัสสินค้า และราคาขายเพื่อเก็บเป็นร่าง",
    href: "#products",
    icon: Package2,
  },
];
const editorial: QuickLink[] = [
  {
    title: "แก้เนื้อหาเว็บไซต์",
    detail: "เลือกหน้าเว็บ บทความ หรือเรื่องราวสินค้า",
    href: "#cms",
    icon: FilePenLine,
  },
  {
    title: "เพิ่มหรือค้นหารูป",
    detail: "เตรียมรูปและเขียนคำอธิบายสำหรับคนที่ใช้โปรแกรมอ่านหน้าจอ",
    href: "#media",
    icon: Images,
  },
];
const client: QuickLink[] = [
  {
    title: "ค้นหาลูกค้า",
    detail: "ค้นด้วยชื่อหรืออีเมล แล้วเปิดประวัติคำสั่งซื้อและที่อยู่",
    href: "#customers",
    icon: Users,
  },
  {
    title: "ลองบันทึกงานดูแลลูกค้า",
    detail: "เปิดโปรไฟล์ตัวอย่างแล้วเลือกบันทึกติดตาม",
    href: "#customers/demo-customer-01",
    icon: UserRound,
  },
];

export function StartPage() {
  return (
    <>
      <PageTitle
        title="เริ่มต้นใช้งาน"
        description="เลือกงานที่ต้องทำ แล้วลองตามขั้นตอนด้วยข้อมูลตัวอย่าง"
      />
      <div className="guide-stack">
        <Card className="detail-card">
          <CardHeader>
            <CardTitle>จัดการร้านค้า</CardTitle>
          </CardHeader>
          <CardContent>
            <QuickLinks links={operations} />
          </CardContent>
        </Card>
        <Card className="detail-card">
          <CardHeader>
            <CardTitle>จัดการเนื้อหา</CardTitle>
          </CardHeader>
          <CardContent>
            <QuickLinks links={editorial} />
          </CardContent>
        </Card>
        <Card className="detail-card">
          <CardHeader>
            <CardTitle>ดูแลลูกค้า</CardTitle>
          </CardHeader>
          <CardContent>
            <QuickLinks links={client} />
          </CardContent>
        </Card>
        <Card className="detail-card">
          <CardHeader>
            <CardTitle>เมนูเต็มในระบบเดิม</CardTitle>
          </CardHeader>
          <CardContent className="guide-native">
            <details>
              <summary>จัดการร้านค้าและลูกค้าใน Medusa</summary>
              <p>
                ใช้จัดการตัวเลือกสินค้าและรหัส SKU หลายแบบ หมวดสินค้า รายการราคา คลัง
                ช่องทางขาย โปรโมชัน คำสั่งซื้อ และกลุ่มลูกค้า เปิดภาษาไทยที่ Settings →
                Profile → Edit → Language → ไทย
              </p>
              <Button variant="outline" asChild>
                <a
                  href="https://docs.medusajs.com/user-guide/settings/profile"
                  target="_blank"
                  rel="noreferrer"
                >
                  วิธีเปลี่ยนภาษาใน Medusa
                </a>
              </Button>
            </details>
            <details>
              <summary>จัดการเนื้อหาใน Payload</summary>
              <p>
                ใช้แก้ช่องข้อมูลทั้งหมดของแต่ละประเภท จัดการคลังสื่อ และตั้งค่าเว็บไซต์
                เมื่อเปิดภาษาไทย ผู้ดูแลเลือกได้จากหน้าบัญชี
                ชื่อเมนูและฟิลด์เฉพาะร้านต้องกำหนดคำไทยเพิ่มในโปรเจกต์
              </p>
              <Button variant="outline" asChild>
                <a
                  href="https://payloadcms.com/docs/configuration/i18n"
                  target="_blank"
                  rel="noreferrer"
                >
                  คู่มือภาษาใน Payload
                </a>
              </Button>
            </details>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
