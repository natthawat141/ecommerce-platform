import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CircleAlert,
  ClipboardList,
  FilePenLine,
  PackageCheck,
  Timer,
  Truck,
  Wallet,
} from "lucide-react";
import type { Workspace } from "@/domain";
import { fixtureDate } from "@/fixtures";
import {
  count,
  displayDate,
  includes,
  isExpiringLot,
} from "@/lib/presentation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DataTable } from "@/components/patterns/data-table";
import { MetricCard } from "@/components/patterns/metric-card";
import { orderColumns } from "@/features/orders/order-columns";
import { ListCard, PageTitle, SearchBox, Toolbar } from "./common";

const tabs = [
  ["all", "ทั้งหมด"],
  ["ready_to_pack", "พร้อมแพ็ก"],
  ["awaiting_payment", "รอชำระ"],
  ["awaiting_handoff", "รอส่งมอบ"],
] as const;
const lanes = [
  { id: "all", label: "คำสั่งซื้อในคิว", icon: ClipboardList, tone: "neutral" },
  { id: "awaiting_payment", label: "รอชำระ", icon: Wallet, tone: "amber" },
  { id: "ready_to_pack", label: "พร้อมแพ็ก", icon: PackageCheck, tone: "mint" },
  { id: "awaiting_handoff", label: "รอส่งมอบ", icon: Truck, tone: "blue" },
] as const;

export function Overview({ data }: { data: Workspace }) {
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const queue = data.orders.filter((order) => order.status !== "shipped");
  const orders = queue.filter(
    (order) =>
      (filter === "all" || order.status === filter) &&
      includes(
        query,
        order.number,
        order.recipient,
        ...order.items.map((item) => item.sku),
      ),
  );
  const expiring = data.lots.filter((lot) => isExpiringLot(lot, fixtureDate));
  const review = data.payments.filter((payment) => payment.status === "review");
  const drafts = data.content.filter((item) => item.status === "draft");
  return (
    <>
      <PageTitle
        title="ภาพรวมงาน"
        description="ตรวจคิวคำสั่งซื้อและรายการที่ต้องติดตาม"
        action={
          <div className="overview-actions">
            <span className="view-date">
              <CalendarDays />
              {displayDate(fixtureDate)}
            </span>
            <Button asChild>
              <a href="#orders">
                ดูคำสั่งซื้อทั้งหมด <ArrowRight data-icon="inline-end" />
              </a>
            </Button>
          </div>
        }
      />
      <div className="metric-grid" aria-label="สรุปคิวคำสั่งซื้อ">
        {lanes.map((lane) => (
          <MetricCard
            key={lane.id}
            label={lane.label}
            selected={filter === lane.id}
            value={count(
              lane.id === "all"
                ? queue.length
                : queue.filter((order) => order.status === lane.id).length,
            )}
            icon={
              <span className="metric-icon" data-tone={lane.tone}>
                <lane.icon aria-hidden="true" />
              </span>
            }
            action={
              <Button
                variant="ghost"
                size="sm"
                className="metric-action"
                aria-pressed={filter === lane.id}
                onClick={() => setFilter(lane.id)}
                aria-label={"กรองคิว " + lane.label}
              >
                ดูคิว
                <ArrowRight data-icon="inline-end" />
              </Button>
            }
          />
        ))}
      </div>
      <section aria-labelledby="queue-title">
        <ListCard>
          <div className="list-heading">
            <div>
              <h2 id="queue-title">คิวคำสั่งซื้อ</h2>
              <p>สถานะการชำระเงินและจัดส่งของแต่ละรายการ</p>
            </div>
          </div>
          <Toolbar tabs={tabs} value={filter} onTab={setFilter}>
            <SearchBox
              label="ค้นหาเลขคำสั่งซื้อหรือผู้รับ"
              value={query}
              onChange={setQuery}
            />
          </Toolbar>
          <DataTable
            rows={orders}
            total={queue.length}
            columns={orderColumns}
            label="ตารางคิวคำสั่งซื้อ"
            emptyText={
              queue.length ? "ไม่พบคำสั่งซื้อที่ตรงกับตัวกรอง" : "ไม่มีคำสั่งซื้อที่ต้องดำเนินการ"
            }
          />
        </ListCard>
      </section>
      <Card className="exception-card">
        <CardHeader>
          <CardTitle>ต้องติดตาม</CardTitle>
          <CardDescription>รายการที่ควรตรวจแยกจากคิวคำสั่งซื้อ</CardDescription>
        </CardHeader>
        <CardContent className="exception-links">
          <FollowLink
            href="#payments?status=review"
            icon={CircleAlert}
            tone="rose"
            title="ยอดชำระไม่ตรง"
            detail="ตรวจยอดจากรายการชำระ"
            total={review.length}
          />
          <FollowLink
            href="#stock?view=expiring"
            icon={Timer}
            tone="amber"
            title="ล็อตใกล้หมดอายุ"
            detail="ภายใน 60 วัน"
            total={expiring.length}
          />
          <FollowLink
            href="#content?status=draft"
            icon={FilePenLine}
            tone="blue"
            title="เนื้อหาฉบับร่าง"
            detail="ตรวจเนื้อหาที่รอแก้ไข"
            total={drafts.length}
          />
        </CardContent>
      </Card>
    </>
  );
}

function FollowLink({
  href,
  icon: Icon,
  tone,
  title,
  detail,
  total,
}: {
  href: string;
  icon: typeof CircleAlert;
  tone: string;
  title: string;
  detail: string;
  total: number;
}) {
  return (
    <a className="follow-link" href={href}>
      <span className="follow-icon" data-tone={tone}>
        <Icon aria-hidden="true" />
      </span>
      <span className="follow-label">
        <strong>{title}</strong>
        <small>{detail}</small>
      </span>
      <strong className="follow-number">{count(total)}</strong>
      <ArrowRight className="follow-arrow" aria-hidden="true" />
    </a>
  );
}
