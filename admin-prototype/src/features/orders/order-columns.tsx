import type { ColumnDef } from "@tanstack/react-table";
import { ArrowRight } from "lucide-react";
import type { Order } from "@/domain";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Status } from "@/components/admin/common";
import { thb } from "@/lib/presentation";

export const orderLink = (id: string) => "#orders/" + encodeURIComponent(id);
export const orderColumns: ColumnDef<Order>[] = [
  {
    accessorKey: "number",
    header: "เลขคำสั่งซื้อ",
    cell: ({ row: { original: order } }) => (
      <div>
        <a href={orderLink(order.id)} className="entity-link">
          {order.number}
        </a>
        <span className="cell-secondary">{order.date}</span>
      </div>
    ),
  },
  {
    accessorKey: "recipient",
    header: "ผู้รับ",
    cell: ({ row: { original: order } }) => (
      <div>
        <strong className="cell-label">{order.recipient}</strong>
        <span className="cell-secondary">{order.destination}</span>
      </div>
    ),
  },
  {
    accessorKey: "amountThb",
    header: () => <span className="money-heading">ยอดรวม</span>,
    cell: ({ row: { original: order } }) => (
      <span className="money-cell">{thb(order.amountThb)}</span>
    ),
  },
  {
    id: "order",
    header: "สถานะคำสั่งซื้อ",
    cell: () => (
      <Badge variant="outline" className="operation-badge">
        รับแล้ว
      </Badge>
    ),
  },
  {
    accessorKey: "paymentStatus",
    header: "การชำระเงิน",
    cell: ({ row: { original: order } }) => (
      <Status value={order.paymentStatus} />
    ),
  },
  {
    accessorKey: "status",
    header: "คลัง / จัดส่ง",
    cell: ({ row: { original: order } }) => (
      <Status
        value={
          order.status === "awaiting_payment" ? "unfulfilled" : order.status
        }
      />
    ),
  },
  {
    id: "action",
    header: "ถัดไป",
    cell: ({ row: { original: order } }) => (
      <Button size="sm" variant="ghost" asChild>
        <a href={orderLink(order.id)}>
          {order.status === "ready_to_pack"
            ? "เปิดงานแพ็ก"
            : order.status === "awaiting_handoff"
              ? "เปิดงานจัดส่ง"
              : "ดูรายละเอียด"}
          <ArrowRight data-icon="inline-end" />
        </a>
      </Button>
    ),
  },
];
