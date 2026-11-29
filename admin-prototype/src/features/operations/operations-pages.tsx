import { useMemo, useState } from "react";
import { ArrowRight, Plus, Truck, Users } from "lucide-react";
import type { ColumnDef } from "@tanstack/react-table";
import type { Customer, Order, Promotion, Workspace } from "@/domain";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/patterns/data-table";
import {
  ListCard,
  PageTitle,
  SearchBox,
  Status,
  Toolbar,
} from "@/components/admin/common";
import { carriers, displayDate, includes, thb } from "@/lib/presentation";
import {
  customerGroups,
  customerLink,
} from "@/features/operations/customer-page";
import { Badge } from "@/components/ui/badge";
import { orderLink } from "@/features/orders/order-columns";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

type CustomerRow = Customer & { orders: number; lastOrder: string | null };
const customerTabs = [
  ["all", "ทั้งหมด"],
  ["registered", "สมาชิก"],
  ["guest", "ซื้อโดยไม่สมัคร"],
] as const;
export function CustomersPage({ data }: { data: Workspace }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const rows = data.customers
    .filter(
      (item) =>
        (filter === "all" || item.accountType === filter) &&
        includes(
          query,
          item.name,
          item.email,
          item.city,
          ...item.groups.map((group) => customerGroups[group]),
        ),
    )
    .map((item) => {
      const history = data.orders.filter(
        (order) => order.customerId === item.id,
      );
      return {
        ...item,
        orders: history.length,
        lastOrder: history.reduce<string | null>(
          (latest, order) =>
            !latest || latest < order.placedOn ? order.placedOn : latest,
          null,
        ),
      };
    });
  const columns = useMemo<ColumnDef<CustomerRow>[]>(
    () => [
      {
        accessorKey: "name",
        header: "ลูกค้า",
        cell: ({ row: { original: item } }) => (
          <div className="catalog-identity">
            <Avatar>
              <AvatarFallback>
                <Users aria-hidden="true" />
              </AvatarFallback>
            </Avatar>
            <div>
              <a className="entity-link" href={customerLink(item.id)}>
                {item.name}
              </a>
              <span className="cell-secondary">{item.email}</span>
            </div>
          </div>
        ),
      },
      {
        accessorKey: "accountType",
        header: "ประเภทบัญชี",
        cell: ({ row: { original: item } }) =>
          item.accountType === "guest" ? "ซื้อโดยไม่สมัคร" : "สมาชิก",
      },
      {
        id: "groups",
        header: "กลุ่มลูกค้า",
        cell: ({ row: { original: item } }) =>
          item.groups.length ? (
            <div className="flex gap-1">
              {item.groups.map((group) => (
                <Badge key={group} variant="secondary">
                  {customerGroups[group]}
                </Badge>
              ))}
            </div>
          ) : (
            "—"
          ),
      },
      { accessorKey: "orders", header: "คำสั่งซื้อ" },
      {
        accessorKey: "lastOrder",
        header: "สั่งซื้อล่าสุด",
        cell: ({ row: { original: item } }) =>
          item.lastOrder ? displayDate(item.lastOrder) : "—",
      },
      {
        id: "details",
        header: "รายละเอียด",
        cell: ({ row: { original: item } }) => (
          <Button variant="ghost" size="sm" asChild>
            <a href={customerLink(item.id)} aria-label={"เปิดข้อมูล " + item.name}>
              เปิดข้อมูล <ArrowRight data-icon="inline-end" />
            </a>
          </Button>
        ),
      },
    ],
    [],
  );
  return (
    <>
      <PageTitle
        title="ลูกค้า"
        description="ค้นลูกค้า เช็กประวัติการซื้อ ที่อยู่จัดส่ง และงานที่ต้องติดตาม"
      />
      <ListCard>
        <Toolbar tabs={customerTabs} value={filter} onTab={setFilter}>
          <SearchBox
            label="ค้นหาชื่อ อีเมล หรือกลุ่มลูกค้า"
            value={query}
            onChange={setQuery}
          />
        </Toolbar>
        <DataTable
          rows={rows}
          columns={columns}
          total={data.customers.length}
          label="ตารางลูกค้า"
        />
      </ListCard>
    </>
  );
}

const promoTabs = [
  ["all", "ทั้งหมด"],
  ["draft", "ฉบับร่าง"],
  ["active", "ใช้งานอยู่"],
  ["ended", "สิ้นสุดแล้ว"],
] as const;
export function PromotionsPage({
  data,
  onOpen,
}: {
  data: Workspace;
  onOpen: (id?: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const rows = data.promotions.filter(
    (item) =>
      (filter === "all" || filter === item.status) &&
      includes(query, item.name, item.code),
  );
  const columns = useMemo<ColumnDef<Promotion>[]>(
    () => [
      {
        accessorKey: "name",
        header: "โปรโมชัน",
        cell: ({ row: { original: item } }) => (
          <div>
            <Button
              variant="link"
              className="table-name"
              onClick={() => onOpen(item.id)}
            >
              {item.name}
            </Button>
            <span className="cell-secondary">{item.code}</span>
          </div>
        ),
      },
      {
        accessorKey: "value",
        header: "ส่วนลด",
        cell: ({ row: { original: item } }) =>
          item.kind === "percentage" ? item.value + "%" : thb(item.value),
      },
      {
        accessorKey: "minimumThb",
        header: "ยอดซื้อขั้นต่ำ",
        cell: ({ row: { original: item } }) => (
          <span className="money-cell">{thb(item.minimumThb)}</span>
        ),
      },
      {
        accessorKey: "endsOn",
        header: "ระยะเวลา",
        cell: ({ row: { original: item } }) => (
          <div>
            {displayDate(item.startsOn)}
            <span className="cell-secondary">
              ถึง {displayDate(item.endsOn)}
            </span>
          </div>
        ),
      },
      {
        accessorKey: "status",
        header: "สถานะ",
        cell: ({ row: { original: item } }) => <Status value={item.status} />,
      },
    ],
    [onOpen],
  );
  return (
    <>
      <PageTitle
        title="โปรโมชัน"
        description="ตรวจรหัสส่วนลด เงื่อนไข และระยะเวลาที่กำหนด"
        action={
          <Button onClick={() => onOpen()}>
            <Plus data-icon="inline-start" />
            สร้างโปรโมชันร่าง
          </Button>
        }
      />
      <ListCard>
        <Toolbar tabs={promoTabs} value={filter} onTab={setFilter}>
          <SearchBox
            label="ค้นหาชื่อหรือรหัสส่วนลด"
            value={query}
            onChange={setQuery}
          />
        </Toolbar>
        <DataTable
          rows={rows}
          columns={columns}
          total={data.promotions.length}
          label="ตารางโปรโมชัน"
        />
      </ListCard>
    </>
  );
}

const shipTabs = [
  ["all", "ทั้งหมด"],
  ["awaiting_handoff", "รอส่งมอบ"],
  ["shipped", "ส่งมอบแล้ว"],
] as const;
export function ShippingPage({
  data,
  onTrack,
  onHandoff,
}: {
  data: Workspace;
  onTrack: (id: string) => void;
  onHandoff: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("awaiting_handoff");
  const shipments = data.orders.filter(
    (item) => item.status === "awaiting_handoff" || item.status === "shipped",
  );
  const rows = shipments.filter(
    (item) =>
      (filter === "all" || filter === item.status) &&
      includes(query, item.number, item.recipient, item.tracking),
  );
  const columns = useMemo<ColumnDef<Order>[]>(
    () => [
      {
        accessorKey: "number",
        header: "เลขคำสั่งซื้อ",
        cell: ({ row: { original: item } }) => (
          <a href={orderLink(item.id)} className="entity-link">
            {item.number}
          </a>
        ),
      },
      {
        accessorKey: "recipient",
        header: "ผู้รับ",
        cell: ({ row: { original: item } }) => (
          <div>
            {item.recipient}
            <span className="cell-secondary">{item.destination}</span>
          </div>
        ),
      },
      {
        accessorKey: "tracking",
        header: "เลขพัสดุ",
        cell: ({ row: { original: item } }) => item.tracking || "ยังไม่บันทึก",
      },
      {
        id: "carrier",
        header: "ขนส่ง / วันส่งมอบ",
        cell: ({ row: { original: item } }) =>
          item.handoff ? (
            <div>
              {carriers[item.handoff.carrier]}
              <span className="cell-secondary">
                {displayDate(item.handoff.handedOffOn)}
              </span>
            </div>
          ) : (
            "—"
          ),
      },
      {
        accessorKey: "status",
        header: "สถานะจัดส่ง",
        cell: ({ row: { original: item } }) => <Status value={item.status} />,
      },
      {
        id: "next",
        header: "ถัดไป",
        cell: ({ row: { original: item } }) =>
          item.status === "shipped" ? (
            <Button variant="ghost" asChild size="sm">
              <a href={orderLink(item.id)}>ดูรายละเอียด</a>
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                item.tracking ? onHandoff(item.id) : onTrack(item.id)
              }
            >
              <Truck data-icon="inline-start" />
              {item.tracking ? "ยืนยันส่งมอบ" : "บันทึกเลขพัสดุ"}
            </Button>
          ),
      },
    ],
    [onTrack, onHandoff],
  );
  return (
    <>
      <PageTitle
        title="จัดส่ง"
        description="ตรวจเลขพัสดุของงานที่แพ็กเสร็จ และบันทึกการส่งมอบตัวอย่าง"
      />
      <ListCard>
        <Toolbar tabs={shipTabs} value={filter} onTab={setFilter}>
          <SearchBox
            label="ค้นหาคำสั่งซื้อ ผู้รับ หรือเลขพัสดุ"
            value={query}
            onChange={setQuery}
          />
        </Toolbar>
        <DataTable
          rows={rows}
          columns={columns}
          total={shipments.length}
          label="ตารางจัดส่ง"
        />
      </ListCard>
    </>
  );
}
