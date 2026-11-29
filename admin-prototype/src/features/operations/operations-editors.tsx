import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { FieldGroup } from "@/components/ui/field";
import type { Handoff, Order, Promotion, PromotionDraft } from "@/domain";
import { adapter } from "@/mock-adapter";
import { fixtureDate } from "@/fixtures";
import { handoffSchema, promotionDraftSchema } from "@/lib/demo-schemas";
import { carriers } from "@/lib/presentation";
import {
  EditorActions,
  EditorHeader,
  ErrorAlert,
  SelectField,
  TextField,
  useEditorAction,
} from "@/components/admin/editor-kit";
import { Status } from "@/components/admin/common";
import { orderLink } from "@/features/orders/order-columns";

export function PromotionEditor({
  record,
  close,
  afterSave,
}: {
  record?: Promotion;
  close: () => void;
  afterSave: () => Promise<void>;
}) {
  const { busy, error, commit } = useEditorAction(afterSave);
  const readOnly = !!record && record.status !== "draft";
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PromotionDraft>({
    resolver: zodResolver(promotionDraftSchema),
    defaultValues: record ?? {
      name: "",
      code: "",
      kind: "percentage",
      value: 10,
      minimumThb: 0,
      startsOn: fixtureDate,
      endsOn: fixtureDate,
    },
  });
  return (
    <>
      <EditorHeader
        title={record?.name ?? "สร้างโปรโมชันร่าง"}
        description={
          readOnly
            ? "รายละเอียดเงื่อนไขส่วนลด"
            : "กำหนดรหัส ส่วนลด และช่วงเวลาของแคมเปญ"
        }
      />
      <form
        className="editor-form"
        onSubmit={handleSubmit((values) =>
          commit(
            () => adapter.savePromotionDraft(record?.id ?? null, values),
            "บันทึกโปรโมชันร่างในเดโมแล้ว",
          ),
        )}
      >
        <div className="editor-scroll">
          {record && <Status value={record.status} />}
          <FieldGroup>
            <TextField
              label="ชื่อโปรโมชัน"
              disabled={readOnly}
              error={errors.name?.message}
              {...register("name")}
            />
            <TextField
              label="รหัสส่วนลด"
              disabled={readOnly}
              error={errors.code?.message}
              {...register("code")}
            />
            <FieldGroup className="editor-pair">
              <Controller
                name="kind"
                control={control}
                render={({ field }) => (
                  <SelectField
                    name={field.name}
                    label="ประเภทส่วนลด"
                    value={field.value}
                    onChange={field.onChange}
                    options={[
                      { id: "percentage", label: "เปอร์เซ็นต์" },
                      { id: "fixed", label: "จำนวนเงินบาท" },
                    ]}
                    disabled={readOnly}
                  />
                )}
              />
              <TextField
                label="ค่าส่วนลด"
                type="number"
                step=".01"
                disabled={readOnly}
                error={errors.value?.message}
                {...register("value", { valueAsNumber: true })}
              />
            </FieldGroup>
            <TextField
              label="ยอดซื้อขั้นต่ำ (บาท)"
              type="number"
              step=".01"
              disabled={readOnly}
              error={errors.minimumThb?.message}
              {...register("minimumThb", { valueAsNumber: true })}
            />
            <FieldGroup className="editor-pair">
              <TextField
                label="วันเริ่มต้น"
                type="date"
                disabled={readOnly}
                error={errors.startsOn?.message}
                {...register("startsOn")}
              />
              <TextField
                label="วันสิ้นสุด"
                type="date"
                disabled={readOnly}
                error={errors.endsOn?.message}
                {...register("endsOn")}
              />
            </FieldGroup>
          </FieldGroup>
          <ErrorAlert message={error} />
        </div>
        <EditorActions
          close={close}
          busy={busy}
          submit={readOnly ? undefined : "บันทึกโปรโมชันร่าง"}
        />
      </form>
    </>
  );
}

export function HandoffEditor({
  order,
  close,
  afterSave,
}: {
  order: Order;
  close: () => void;
  afterSave: () => Promise<void>;
}) {
  const { busy, error, commit } = useEditorAction(afterSave);
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<Handoff>({
    resolver: zodResolver(handoffSchema),
    defaultValues: { carrier: "thailand_post", handedOffOn: fixtureDate },
  });
  return (
    <>
      <EditorHeader
        title={"ส่งมอบ " + order.number}
        description={order.recipient + " · เลขพัสดุ " + order.tracking}
      />
      <form
        className="editor-form"
        onSubmit={handleSubmit((values) =>
          commit(
            () => adapter.recordHandoff(order.id, values),
            "บันทึกส่งมอบในเดโมแล้ว",
          ),
        )}
      >
        <div className="editor-scroll">
          <Alert>
            <AlertDescription>
              บันทึกแล้ว รายการนี้จะย้ายจาก “รอส่งมอบ” ไป “ส่งมอบแล้ว” ในเดโม
            </AlertDescription>
          </Alert>
          <FieldGroup>
            <Controller
              name="carrier"
              control={control}
              render={({ field }) => (
                <SelectField
                  name={field.name}
                  label="ผู้ขนส่ง"
                  value={field.value}
                  onChange={field.onChange}
                  options={Object.entries(carriers).map(([id, label]) => ({
                    id,
                    label,
                  }))}
                  required
                />
              )}
            />
            <TextField
              label="วันที่ส่งมอบ"
              type="date"
              min={order.placedOn}
              max={fixtureDate}
              error={errors.handedOffOn?.message}
              {...register("handedOffOn")}
            />
          </FieldGroup>
          <ErrorAlert message={error} />
        </div>
        <EditorActions
          close={close}
          submit="ยืนยันส่งมอบในเดโม"
          busy={busy}
          secondary={
            <Button variant="ghost" asChild>
              <a href={orderLink(order.id)} onClick={close}>
                ดูคำสั่งซื้อ
              </a>
            </Button>
          }
        />
      </form>
    </>
  );
}
