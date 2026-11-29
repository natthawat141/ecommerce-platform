import { useState } from "react";
import {
  Check,
  ClipboardList,
  MapPin,
  PackageCheck,
  Truck,
} from "lucide-react";
import type { Order, Product, Workspace } from "@/domain";
import { adapter } from "@/mock-adapter";
import { thb } from "@/lib/presentation";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { FieldGroup } from "@/components/ui/field";
import { Status } from "./common";
import {
  EditorActions,
  EditorHeader,
  ErrorAlert,
  fieldText,
  SelectField,
  TextField,
  useEditorAction,
} from "./editor-kit";

export function OrderEditor({
  order,
  close,
  afterSave,
}: {
  order: Order;
  close: () => void;
  afterSave: () => Promise<void>;
}) {
  const { busy, error, run } = useEditorAction(afterSave);
  const canPack =
    order.status === "ready_to_pack" &&
    order.paymentStatus === "verified" &&
    order.items.every((item) => item.lotCode);
  const canTrack = order.status === "awaiting_handoff";
  const steps = [
    {
      id: "payment",
      name: "ชำระเงิน",
      icon: Check,
      done: order.paymentStatus === "verified",
    },
    {
      id: "packing",
      name: "แพ็กสินค้า",
      icon: PackageCheck,
      done: canTrack,
      active: canPack,
    },
    {
      id: "handoff",
      name: "ส่งมอบ",
      icon: Truck,
      done: false,
      active: canTrack,
    },
  ];
  return (
    <>
      <EditorHeader
        title={"ออเดอร์ " + order.number}
        description={order.recipient + " · " + order.date}
      />
      <form
        className="editor-form"
        onSubmit={(event) =>
          void run(
            event,
            async (data) => {
              if (canPack) await adapter.recordPacking(order.id);
              if (canTrack) {
                const tracking = fieldText(data, "tracking");
                if (!tracking) throw new Error("กรอกเลขพัสดุ");
                await adapter.saveTracking(order.id, tracking);
              }
            },
            canPack ? "บันทึกแพ็กเสร็จในเดโมแล้ว" : "บันทึกเลขพัสดุตัวอย่างแล้ว",
          )
        }
      >
        <div className="editor-scroll">
          <div className="order-progress" aria-label="ความคืบหน้าออเดอร์">
            {steps.map((step) => (
              <div
                key={step.id}
                data-done={step.done}
                data-active={step.active ?? false}
              >
                <step.icon aria-hidden="true" />
                <span>{step.name}</span>
              </div>
            ))}
          </div>
          <dl className="order-facts">
            <div>
              <dt>สถานะงาน</dt>
              <dd>
                <Status value={order.status} />
              </dd>
            </div>
            <div>
              <dt>การชำระเงิน</dt>
              <dd>
                <Status value={order.paymentStatus} />
              </dd>
            </div>
            <div>
              <dt>ยอดรวม</dt>
              <dd className="numeric font-semibold">{thb(order.amountThb)}</dd>
            </div>
          </dl>
          <section className="editor-section">
            <h3>
              <ClipboardList />
              รายการที่ต้องหยิบ
            </h3>
            <ul className="order-items">
              {order.items.map((item, index) => (
                <li key={item.sku + "-" + index}>
                  <div>
                    <strong>{item.name}</strong>
                    <small>
                      {item.sku} ·{" "}
                      {item.lotCode ? "ล็อต " + item.lotCode : "ยังไม่จัดล็อต"}
                    </small>
                  </div>
                  <strong>× {item.quantity}</strong>
                </li>
              ))}
            </ul>
          </section>
          <section className="editor-section">
            <h3>
              <MapPin />
              ข้อมูลจัดส่ง
            </h3>
            <p>
              {order.recipient} · {order.destination}
            </p>
          </section>
          {canTrack && (
            <FieldGroup>
              <TextField
                label="เลขพัสดุ"
                name="tracking"
                defaultValue={order.tracking}
                required
                maxLength={60}
                placeholder="เช่น DEMO-TH-1048"
              />
            </FieldGroup>
          )}
          {canPack && (
            <Alert>
              <PackageCheck />
              <AlertDescription>
                บันทึกแพ็กแล้ว ออเดอร์จะย้ายไปคิวรอส่งมอบ
              </AlertDescription>
            </Alert>
          )}
          {!canPack && !canTrack && (
            <Alert>
              <ClipboardList />
              <AlertDescription>
                ตรวจสถานะชำระเงินและจัดล็อตก่อนเปิดงานแพ็ก
              </AlertDescription>
            </Alert>
          )}
          <ErrorAlert message={error} />
        </div>
        <EditorActions
          close={close}
          busy={busy}
          submit={canPack ? "ยืนยันแพ็กเสร็จ" : canTrack ? "บันทึกเลขพัสดุ" : undefined}
        />
      </form>
    </>
  );
}

export function ProductEditor({
  product,
  close,
  afterSave,
}: {
  product?: Product;
  close: () => void;
  afterSave: () => Promise<void>;
}) {
  const { busy, error, run } = useEditorAction(afterSave);
  const readOnly = product?.status === "published";
  return (
    <>
      <EditorHeader
        title={product?.name ?? "เพิ่มสินค้าร่าง"}
        description={
          readOnly
            ? "รายละเอียดสินค้าที่เผยแพร่แล้ว"
            : "ระบุชื่อ SKU และราคาเพื่อเตรียมสินค้าก่อนเปิดขาย"
        }
      />
      <form
        className="editor-form"
        onSubmit={(event) =>
          void run(
            event,
            (data) => {
              const name = fieldText(data, "name");
              const sku = fieldText(data, "sku").toUpperCase();
              if (!name || !sku) throw new Error("กรอกชื่อและ SKU");
              return adapter.saveProductDraft(product?.id ?? null, {
                name,
                sku,
                handle: fieldText(data, "handle"),
                priceThb: Number(fieldText(data, "priceThb")),
              });
            },
            "บันทึกสินค้าร่างในเดโมแล้ว",
          )
        }
      >
        <div className="editor-scroll">
          {product && <Status value={product.status} />}
          <FieldGroup>
            <TextField
              label="ชื่อสินค้า"
              name="name"
              defaultValue={product?.name}
              required
              maxLength={120}
              disabled={readOnly}
            />
            <TextField
              label="SKU"
              name="sku"
              defaultValue={product?.sku}
              required
              maxLength={80}
              disabled={readOnly}
            />
            <TextField
              label="Slug ของสินค้า"
              name="handle"
              defaultValue={product?.handle}
              required
              maxLength={100}
              pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
              disabled={readOnly}
            />
            <TextField
              label="ราคา (บาท)"
              name="priceThb"
              type="number"
              min="3000.01"
              max="1000000"
              step="0.01"
              defaultValue={product?.priceThb}
              required
              disabled={readOnly}
            />
          </FieldGroup>
          <ErrorAlert message={error} />
        </div>
        <EditorActions
          close={close}
          busy={busy}
          submit={readOnly ? undefined : "บันทึกสินค้าร่าง"}
        />
      </form>
    </>
  );
}

export function LotEditor({
  data,
  close,
  afterSave,
  onLot,
}: {
  data: Workspace;
  close: () => void;
  afterSave: () => Promise<void>;
  onLot: (id: string) => void;
}) {
  const { busy, error, run } = useEditorAction(afterSave);
  const locations = [...new Set(data.stock.map((row) => row.location))].map(
    (location) => ({ id: location, label: location }),
  );
  const [sku, setSku] = useState("");
  return (
    <>
      <EditorHeader
        title="รับล็อตสินค้า"
        description="บันทึก SKU จำนวนรับเข้า และวันหมดอายุ"
      />
      <form
        className="editor-form"
        onSubmit={(event) =>
          void run(
            event,
            async (form) => {
              const code = fieldText(form, "code").toUpperCase();
              const location = fieldText(form, "location");
              if (!code || !sku || !location)
                throw new Error("เลือกสินค้าและคลัง แล้วกรอกเลขล็อต");
              const lot = await adapter.receiveLot({
                sku,
                code,
                location,
                receivedQuantity: Number(fieldText(form, "receivedQuantity")),
                expiresOn: fieldText(form, "expiresOn"),
                status:
                  fieldText(form, "status") === "sellable"
                    ? "sellable"
                    : "on_hold",
              });
              onLot(lot.id);
            },
            "บันทึกรับล็อตในเดโมแล้ว",
          )
        }
      >
        <div className="editor-scroll">
          <FieldGroup>
            <SelectField
              name="sku"
              label="สินค้า / SKU"
              options={data.products.map((item) => ({
                id: item.sku,
                label: item.name + " · " + item.sku,
              }))}
              value={sku}
              onChange={setSku}
              placeholder="เลือกสินค้า"
              required
            />
            <TextField
              label="เลขล็อต"
              name="code"
              required
              maxLength={80}
              placeholder="เช่น MR-GIFT-04"
            />
            <FieldGroup className="editor-pair">
              <TextField
                label="จำนวนรับเข้า"
                name="receivedQuantity"
                type="number"
                min={1}
                max={100000}
                step={1}
                required
              />
              <TextField
                label="วันหมดอายุ"
                name="expiresOn"
                type="date"
                required
              />
            </FieldGroup>
            <SelectField
              name="location"
              label="คลัง"
              options={locations}
              defaultValue={locations[0]?.id}
              required
            />
            <SelectField
              name="status"
              label="ผลตรวจรับ"
              options={[
                { id: "on_hold", label: "พักตรวจ" },
                { id: "sellable", label: "ขายได้" },
              ]}
              defaultValue="on_hold"
              required
            />
          </FieldGroup>
          <ErrorAlert message={error} />
        </div>
        <EditorActions close={close} submit="บันทึกรับล็อต" busy={busy} />
      </form>
    </>
  );
}
