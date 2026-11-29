import { useState } from "react";
import { ClipboardList, MapPin, MessageSquare, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { DataTable } from "@/components/patterns/data-table";
import { MetricCard } from "@/components/patterns/metric-card";
import { ListCard, PageTitle } from "@/components/admin/common";
import { ErrorAlert, useEditorAction } from "@/components/admin/editor-kit";
import { orderColumns } from "@/features/orders/order-columns";
import { customerNoteSchema } from "@/lib/demo-schemas";
import { count, displayDate, thb } from "@/lib/presentation";
import { adapter } from "@/mock-adapter";
import type { Customer, CustomerGroup, Order } from "@/domain";

export const customerLink = (id: string) =>
  "#customers/" + encodeURIComponent(id);
export const customerGroups: Record<CustomerGroup, string> = {
  returning: "ลูกค้าซื้อซ้ำ",
  corporate: "ลูกค้าองค์กร",
  concierge: "ดูแลพิเศษ",
};
const panels = [
  { id: "profile", label: "ข้อมูลทั่วไป", icon: UserRound },
  { id: "orders", label: "คำสั่งซื้อ", icon: ClipboardList },
  { id: "addresses", label: "ที่อยู่จัดส่ง", icon: MapPin },
  { id: "notes", label: "บันทึกติดตาม", icon: MessageSquare },
] as const;

function FollowUp({
  customer,
  onSaved,
}: {
  customer: Customer;
  onSaved: () => Promise<void>;
}) {
  const [body, setBody] = useState("");
  const [fieldError, setFieldError] = useState("");
  const { commit, busy, error } = useEditorAction(onSaved);
  return (
    <Card className="detail-card">
      <CardHeader>
        <CardTitle>บันทึกติดตาม</CardTitle>
        <CardDescription>
          จดสิ่งที่ทีมต้องทำต่อเมื่อลูกค้าติดต่อมา บันทึกนี้อยู่ในเดโมเท่านั้น
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-5">
        <form
          className="grid gap-3"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            const result = customerNoteSchema.safeParse(body);
            if (!result.success) {
              setFieldError(result.error.issues[0].message);
              return;
            }
            setFieldError("");
            void commit(async () => {
              await adapter.addCustomerNote(customer.id, result.data);
              setBody("");
            }, "บันทึกติดตามในเดโมแล้ว");
          }}
        >
          <Field data-invalid={!!fieldError}>
            <FieldLabel htmlFor="follow-up">สิ่งที่ต้องติดตาม</FieldLabel>
            <Textarea
              id="follow-up"
              maxLength={500}
              value={body}
              onChange={(event) => {
                setBody(event.target.value);
                setFieldError("");
              }}
              placeholder="เช่น เช็กชื่อผู้รับก่อนจัดส่ง"
              aria-invalid={!!fieldError}
              aria-describedby={fieldError ? "follow-up-error" : undefined}
            />
            {fieldError && (
              <FieldError id="follow-up-error">{fieldError}</FieldError>
            )}
          </Field>
          <ErrorAlert message={error} />
          <div>
            <Button disabled={busy} type="submit">
              {busy ? "กำลังบันทึก…" : "บันทึกติดตาม"}
            </Button>
          </div>
        </form>
        {customer.notes.length ? (
          <ul className="order-items">
            {customer.notes.map((note) => (
              <li key={note.id}>
                <p className="min-w-0 whitespace-pre-wrap break-words">
                  {note.body}
                  <small>{displayDate(note.createdOn)}</small>
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">ยังไม่มีบันทึกติดตาม</p>
        )}
      </CardContent>
    </Card>
  );
}

export function CustomerPage({
  customer,
  orders,
  onSaved,
}: {
  customer: Customer;
  orders: Order[];
  onSaved: () => Promise<void>;
}) {
  const [view, setView] = useState("profile");
  const lastOrder = orders.reduce<string | null>(
    (latest, order) =>
      !latest || latest < order.placedOn ? order.placedOn : latest,
    null,
  );
  const paid = orders.filter((order) => order.paymentStatus === "verified");
  const paidSatang = paid.reduce(
    (sum, order) => sum + Math.round(order.amountThb * 100),
    0,
  );
  return (
    <>
      <PageTitle
        title={customer.name}
        description={
          customer.accountType === "guest"
            ? "ลูกค้าที่ซื้อโดยไม่สมัครสมาชิก"
            : "สมาชิกเว็บไซต์"
        }
      />
      <div className="metric-grid customer-metrics">
        <MetricCard label="คำสั่งซื้อทั้งหมด" value={count(orders.length)} />
        <MetricCard label="ยอดคำสั่งซื้อที่ชำระแล้ว" value={thb(paidSatang / 100)} />
        <MetricCard
          label="สั่งซื้อล่าสุด"
          value={lastOrder ? displayDate(lastOrder) : "—"}
        />
      </div>
      <ToggleGroup
        type="single"
        value={view}
        onValueChange={(value) => {
          if (value) setView(value);
        }}
        aria-label="ข้อมูลลูกค้า"
        className="record-views"
      >
        {panels.map(({ id, label, icon: Icon }) => (
          <ToggleGroupItem key={id} value={id}>
            <Icon aria-hidden="true" />
            {label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      {view === "profile" && (
        <div className="detail-grid">
          <Card className="detail-card">
            <CardHeader>
              <CardTitle>ข้อมูลติดต่อ</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="detail-facts">
                <div>
                  <dt>อีเมล</dt>
                  <dd className="break-all">{customer.email}</dd>
                </div>
                <div>
                  <dt>จังหวัด</dt>
                  <dd>{customer.city}</dd>
                </div>
                <div>
                  <dt>เริ่มรู้จักร้านเมื่อ</dt>
                  <dd>{displayDate(customer.createdOn)}</dd>
                </div>
              </dl>
            </CardContent>
          </Card>
          <Card className="detail-card">
            <CardHeader>
              <CardTitle>กลุ่มลูกค้า</CardTitle>
              <CardDescription>
                ใช้แยกกลุ่มสำหรับสิทธิ์ส่วนลดหรือราคาพิเศษ
              </CardDescription>
            </CardHeader>
            <CardContent>
              {customer.groups.length ? (
                <ul className="flex flex-wrap gap-2">
                  {customer.groups.map((group) => (
                    <li key={group}>
                      <Badge variant="secondary">{customerGroups[group]}</Badge>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">ยังไม่อยู่ในกลุ่มลูกค้า</p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
      {view === "orders" && (
        <ListCard>
          <div className="list-heading">
            <h2>ประวัติคำสั่งซื้อ</h2>
          </div>
          <DataTable
            rows={orders}
            columns={orderColumns}
            label="คำสั่งซื้อของลูกค้า"
            total={orders.length}
            emptyText="ลูกค้ารายนี้ยังไม่มีคำสั่งซื้อ"
          />
        </ListCard>
      )}
      {view === "addresses" && (
        <Card className="detail-card">
          <CardHeader>
            <CardTitle>ที่อยู่จัดส่ง</CardTitle>
            <CardDescription>ข้อมูลตัวอย่างสำหรับตรวจที่อยู่ก่อนจัดส่ง</CardDescription>
          </CardHeader>
          <CardContent>
            {customer.addresses.length ? (
              <ul className="order-items">
                {customer.addresses.map((address) => (
                  <li key={address.id}>
                    <div>
                      <strong>{address.label}</strong>
                      <small>
                        {address.district} {address.province}{" "}
                        {address.postalCode}
                      </small>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">ยังไม่มีที่อยู่ที่บันทึกไว้</p>
            )}
          </CardContent>
        </Card>
      )}
      {view === "notes" && <FollowUp customer={customer} onSaved={onSaved} />}
    </>
  );
}
