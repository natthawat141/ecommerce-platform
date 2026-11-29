import { useState } from "react";
import {
  FilePenLine,
  FileText,
  Globe,
  Images,
  MapPin,
  Package2,
} from "lucide-react";
import type { Content, ContentType, Lounge, Workspace } from "@/domain";
import {
  PageTitle,
  SearchBox,
  Toolbar,
  ListCard,
} from "@/components/admin/common";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTable } from "@/components/patterns/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import { includes } from "@/lib/presentation";
import { QuickLinks, type QuickLink } from "@/features/admin-guide/quick-links";

function summary(content: Content[], type: ContentType, detail: string) {
  const rows = content.filter((item) => item.type === type);
  const drafts = rows.filter((item) => item.status === "draft").length;
  return (
    detail +
    " · " +
    rows.length +
    " รายการ" +
    (drafts ? " · ร่าง " + drafts : "")
  );
}

export function CmsPage({ data }: { data: Workspace }) {
  const collections: QuickLink[] = [
    {
      title: "หน้าเว็บ",
      detail: summary(data.content, "page", "แก้หัวเรื่องและรูปของหน้าเว็บ"),
      href: "#content?type=page",
      icon: Globe,
    },
    {
      title: "บทความ",
      detail: summary(data.content, "article", "เตรียมหัวข้อ เนื้อหา และรูปปก"),
      href: "#content?type=article",
      icon: FileText,
    },
    {
      title: "เรื่องราวสินค้า",
      detail: summary(
        data.content,
        "product_story",
        "เขียนเรื่องราวและเลือกรหัสสินค้าที่จะแสดงคู่กัน",
      ),
      href: "#content?type=product_story",
      icon: Package2,
    },
    {
      title: "สถานที่และเลานจ์",
      detail:
        "ตรวจชื่อ ที่อยู่ และเวลาเปิดทั้งสองภาษา · " + data.lounges.length + " รายการ",
      href: "#lounges",
      icon: MapPin,
    },
    {
      title: "คลังสื่อ",
      detail: "ค้นรูปและแก้ข้อความอธิบายรูป · " + data.media.length + " รูป",
      href: "#media",
      icon: Images,
    },
    {
      title: "ตั้งค่าเว็บไซต์",
      detail: "แก้ช่องทางติดต่อและข้อความที่ใช้บนผลค้นหา",
      href: "#site",
      icon: FilePenLine,
    },
  ];
  return (
    <>
      <PageTitle
        title="จัดการเว็บไซต์"
        description="เลือกสิ่งที่ต้องการแก้บนเว็บไซต์ แล้วตรวจตัวอย่างภาษาไทยและอังกฤษก่อนส่งต่อ"
        action={
          <Button variant="outline" asChild>
            <a href="#content?status=draft">ดูเนื้อหาฉบับร่าง</a>
          </Button>
        }
      />
      <Card className="detail-card">
        <CardHeader>
          <CardTitle>เลือกส่วนที่จะจัดการ</CardTitle>
          <CardDescription>
            รายการอ้างอิงประเภทข้อมูลของเว็บไซต์ MARAURA ใน Payload
          </CardDescription>
        </CardHeader>
        <CardContent>
          <QuickLinks links={collections} />
        </CardContent>
      </Card>
    </>
  );
}

export function LoungesPage({ data }: { data: Workspace }) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const rows = data.lounges.filter((row) =>
    includes(query, row.nameTh, row.nameEn, row.city),
  );
  const current = data.lounges.find((row) => row.id === selected);
  const columns: ColumnDef<Lounge>[] = [
    {
      accessorKey: "nameTh",
      header: "สถานที่",
      cell: ({ row: { original: item } }) => (
        <div>
          <Button
            variant="link"
            className="table-name"
            onClick={() => setSelected(item.id)}
            aria-expanded={item.id === selected}
            aria-controls={item.id === selected ? "lounge-details" : undefined}
          >
            {item.nameTh}
          </Button>
          <span className="cell-secondary" lang="en">
            {item.nameEn}
          </span>
        </div>
      ),
    },
    { accessorKey: "city", header: "จังหวัด" },
    { accessorKey: "hoursTh", header: "เวลาเปิด" },
  ];
  return (
    <>
      <PageTitle
        title="สถานที่และเลานจ์"
        description="ตรวจชื่อสถานที่ ที่อยู่ และเวลาเปิดจากข้อมูลตัวอย่าง"
        action={
          <Button variant="outline" asChild>
            <a href="#cms">กลับไปจัดการเว็บไซต์</a>
          </Button>
        }
      />
      <div className="guide-stack">
        <ListCard>
          <Toolbar>
            <SearchBox
              label="ค้นหาชื่อสถานที่หรือจังหวัด"
              value={query}
              onChange={setQuery}
            />
          </Toolbar>
          <DataTable
            rows={rows}
            columns={columns}
            total={data.lounges.length}
            label="ตารางสถานที่และเลานจ์"
          />
        </ListCard>
        {current && (
          <Card className="detail-card" id="lounge-details">
            <CardHeader>
              <CardTitle>{current.nameTh}</CardTitle>
              <CardDescription lang="en">{current.nameEn}</CardDescription>
            </CardHeader>
            <CardContent className="guide-native">
              <section>
                <h3>ภาษาไทย</h3>
                <p>{current.addressTh}</p>
                <p>{current.hoursTh}</p>
              </section>
              <section lang="en">
                <h3>English</h3>
                <p>{current.addressEn}</p>
                <p>{current.hoursEn}</p>
              </section>
            </CardContent>
          </Card>
        )}
      </div>
    </>
  );
}
