import { useState } from "react";
import { ClipboardCheck, MapPin, PackageCheck, Truck } from "lucide-react";
import type { Order, Workspace } from "@/domain";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ListCard,
  PageTitle,
  SearchBox,
  Status,
  Toolbar,
} from "@/components/admin/common";
import { DataTable } from "@/components/patterns/data-table";
import {
  carriers,
  displayDate,
  includes,
  recentDate,
  thb,
} from "@/lib/presentation";
import { fixtureDate } from "@/fixtures";
import { orderColumns } from "./order-columns";

const stages = [
  ["all", "ทั้งหมด"],
  ["awaiting_payment", "รอชำระ"],
  ["ready_to_pack", "พร้อมแพ็ก"],
  ["awaiting_handoff", "รอส่งมอบ"],
  ["shipped", "ส่งมอบแล้ว"],
] as const;
const payments = [
  ["all", "การชำระทั้งหมด"],
  ["verified", "ยืนยันแล้ว"],
  ["pending", "รอยืนยัน"],
  ["review", "ยอดไม่ตรง"],
] as const;
const dates = [
  ["all", "ทุกช่วงเวลา"],
  ["7", "7 วันล่าสุด"],
  ["30", "30 วันล่าสุด"],
] as const;
const readParam = (
  name: string,
  options: readonly (readonly [string, string])[],
) => {
  const value = new URLSearchParams(location.hash.split("?")[1]).get(name);
  return options.some(([key]) => key === value) ? (value ?? "all") : "all";
};
function replaceFilter(name: string, value: string) {
  const params = new URLSearchParams(location.hash.split("?")[1]);
  if (value === "all") params.delete(name);
  else params.set(name, value);
  history.replaceState(
    null,
    "",
    "#orders" + (params.size ? "?" + params.toString() : ""),
  );
}
function FilterSelect({
  label,
  value,
  items,
  onChange,
}: {
  label: string;
  value: string;
  items: readonly (readonly [string, string])[];
  onChange: (value: string) => void;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map(([key, title]) => (
            <SelectItem key={key} value={key}>
              {title}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function OrdersPage({ data }: { data: Workspace }) {
  const [stage, setStage] = useState(() => readParam("stage", stages));
  const [payment, setPayment] = useState(() => readParam("payment", payments));
  const [date, setDate] = useState(() => readParam("date", dates));
  const [query, setQuery] = useState("");
  const minDate = date === "all" ? "" : recentDate(fixtureDate, Number(date));
  const rows = data.orders.filter(
    (item) =>
      (stage === "all" || stage === item.status) &&
      (payment === "all" || payment === item.paymentStatus) &&
      item.placedOn >= minDate &&
      includes(
        query,
        item.number,
        item.recipient,
        ...item.items.map((line) => line.sku),
      ),
  );
  return (
    <>
      <PageTitle
        title="คำสั่งซื้อทั้งหมด"
        description="ค้นหา ติดตามการชำระเงิน และดูความคืบหน้าการจัดส่งแยกรายการ"
      />
      <ListCard>
        <Toolbar
          tabs={stages}
          value={stage}
          onTab={(value) => {
            setStage(value);
            replaceFilter("stage", value);
          }}
        >
          <SearchBox
            label="ค้นหาเลขคำสั่งซื้อหรือผู้รับ"
            value={query}
            onChange={setQuery}
          />
        </Toolbar>
        <div className="secondary-filters">
          <FilterSelect
            label="กรองการชำระเงิน"
            items={payments}
            value={payment}
            onChange={(value) => {
              setPayment(value);
              replaceFilter("payment", value);
            }}
          />
          <FilterSelect
            label="กรองวันที่"
            items={dates}
            value={date}
            onChange={(value) => {
              setDate(value);
              replaceFilter("date", value);
            }}
          />
          {(stage !== "all" ||
            payment !== "all" ||
            date !== "all" ||
            query) && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setStage("all");
                setPayment("all");
                setDate("all");
                setQuery("");
                history.replaceState(null, "", "#orders");
              }}
            >
              ล้างตัวกรอง
            </Button>
          )}
        </div>
        <DataTable
          rows={rows}
          columns={orderColumns}
          label="ตารางคำสั่งซื้อทั้งหมด"
          total={data.orders.length}
        />
      </ListCard>
    </>
  );
}

export function OrderDetailPage({
  order,
  onQuick,
  onHandoff,
}: {
  order: Order;
  onQuick: () => void;
  onHandoff: () => void;
}) {
  const canPack =
    order.status === "ready_to_pack" &&
    order.paymentStatus === "verified" &&
    order.items.every((item) => item.lotCode);
  const canTrack = order.status === "awaiting_handoff";
  const action = canPack ? (
    <Button onClick={onQuick}>
      <PackageCheck data-icon="inline-start" />
      บันทึกการแพ็ก
    </Button>
  ) : canTrack && !order.tracking ? (
    <Button onClick={onQuick}>
      <Truck data-icon="inline-start" />
      บันทึกเลขพัสดุ
    </Button>
  ) : canTrack ? (
    <Button onClick={onHandoff}>
      <Truck data-icon="inline-start" />
      ยืนยันส่งมอบ
    </Button>
  ) : undefined;
  return (
    <>
      <PageTitle
        title={"คำสั่งซื้อ " + order.number}
        description={"ได้รับคำสั่งซื้อ " + order.date + " น."}
        action={action}
      />
      <div className="detail-grid">
        <div className="detail-stack">
          <Card className="detail-card">
            <CardHeader>
              <CardTitle>รายการสินค้า</CardTitle>
              <CardDescription>SKU จำนวน และล็อตที่จัดสรร</CardDescription>
            </CardHeader>
            <CardContent>
              <Table className="detail-items" aria-label="รายการสินค้าในคำสั่งซื้อ">
                <TableHeader>
                  <TableRow>
                    <TableHead>สินค้า</TableHead>
                    <TableHead>ล็อต</TableHead>
                    <TableHead className="text-right">จำนวน</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {order.items.map((item) => (
                    <TableRow key={item.sku + "-" + item.lotCode}>
                      <TableCell>
                        <strong>{item.name}</strong>
                        <span className="cell-secondary">{item.sku}</span>
                      </TableCell>
                      <TableCell>{item.lotCode ?? "ยังไม่จัดล็อต"}</TableCell>
                      <TableCell className="text-right numeric">
                        {item.quantity}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card className="detail-card">
            <CardHeader>
              <CardTitle>ความคืบหน้า</CardTitle>
              <CardDescription>เหตุการณ์ที่มีข้อมูลในคำสั่งซื้อตัวอย่าง</CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="activity-timeline">
                <li>
                  <ClipboardCheck />
                  <div>
                    <strong>รับคำสั่งซื้อ</strong>
                    <small>{order.date} น.</small>
                  </div>
                </li>
                {order.paymentStatus === "verified" && (
                  <li>
                    <ClipboardCheck />
                    <div>
                      <strong>ยืนยันการชำระเงินแล้ว</strong>
                    </div>
                  </li>
                )}
                {(order.status === "awaiting_handoff" ||
                  order.status === "shipped") && (
                  <li>
                    <PackageCheck aria-hidden="true" />
                    <div>
                      <strong>แพ็กสินค้าแล้ว</strong>
                      {order.tracking && <small>เลขพัสดุ {order.tracking}</small>}
                    </div>
                  </li>
                )}
                {order.handoff && (
                  <li>
                    <Truck />
                    <div>
                      <strong>ส่งมอบให้ {carriers[order.handoff.carrier]}</strong>
                      <small>{displayDate(order.handoff.handedOffOn)}</small>
                    </div>
                  </li>
                )}
              </ol>
            </CardContent>
          </Card>
        </div>
        <aside className="detail-stack" aria-label="สรุปและข้อมูลจัดส่ง">
          <Card className="detail-card">
            <CardHeader>
              <CardTitle>สรุปคำสั่งซื้อ</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="detail-facts">
                <div>
                  <dt>ยอดรวม</dt>
                  <dd className="numeric font-semibold">
                    {thb(order.amountThb)}
                  </dd>
                </div>
                <div>
                  <dt>สถานะคำสั่งซื้อ</dt>
                  <dd>
                    <Badge variant="outline" className="operation-badge">
                      รับแล้ว
                    </Badge>
                  </dd>
                </div>
                <div>
                  <dt>การชำระเงิน</dt>
                  <dd>
                    <Status value={order.paymentStatus} />
                  </dd>
                </div>
                <div>
                  <dt>คลัง / จัดส่ง</dt>
                  <dd>
                    <Status
                      value={
                        order.status === "awaiting_payment"
                          ? "unfulfilled"
                          : order.status
                      }
                    />
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
          <Card className="detail-card">
            <CardHeader>
              <CardTitle className="context-title">
                <MapPin />
                ข้อมูลจัดส่ง
              </CardTitle>
            </CardHeader>
            <CardContent className="delivery-detail">
              <strong>{order.recipient}</strong>
              <p>{order.destination}</p>
              <dl className="detail-facts">
                <div>
                  <dt>เลขพัสดุ</dt>
                  <dd>{order.tracking || "ยังไม่มี"}</dd>
                </div>
              </dl>
              {canTrack && order.tracking && (
                <Button size="sm" variant="outline" onClick={onQuick}>
                  แก้เลขพัสดุ
                </Button>
              )}
            </CardContent>
          </Card>
        </aside>
      </div>
    </>
  );
}
