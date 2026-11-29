import { useEffect, useId } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Save } from "lucide-react";
import type { SiteSettingsDraft } from "@/domain";
import { adapter } from "@/mock-adapter";
import { siteSettingsSchema } from "@/lib/demo-schemas";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import {
  ErrorAlert,
  TextField,
  useEditorAction,
} from "@/components/admin/editor-kit";
import { NoResults, PageTitle } from "@/components/admin/common";

export function SettingsPage({
  settings,
  onDirty,
  onSaved,
}: {
  settings: SiteSettingsDraft | null;
  onDirty: (value: boolean) => void;
  onSaved: () => Promise<void>;
}) {
  return (
    <>
      <PageTitle
        title="ตั้งค่าเว็บไซต์"
        description="เตรียมข้อมูลติดต่อและ SEO เริ่มต้นสำหรับ Payload"
      />
      {settings ? (
        <SettingsForm settings={settings} onDirty={onDirty} onSaved={onSaved} />
      ) : (
        <Card>
          <NoResults text="ยังไม่มีข้อมูลตั้งค่าเว็บไซต์สำหรับบัญชีนี้" />
        </Card>
      )}
    </>
  );
}
function SettingsForm({
  settings,
  onDirty,
  onSaved,
}: {
  settings: SiteSettingsDraft;
  onDirty: (value: boolean) => void;
  onSaved: () => Promise<void>;
}) {
  const { busy, error, commit } = useEditorAction(onSaved);
  const {
    register,
    reset,
    handleSubmit,
    formState: { isDirty, errors },
  } = useForm<SiteSettingsDraft>({
    resolver: zodResolver(siteSettingsSchema),
    defaultValues: settings,
  });
  const th = useId();
  const en = useId();
  useEffect(() => {
    onDirty(isDirty);
    return () => onDirty(false);
  }, [onDirty, isDirty]);
  return (
    <form
      className="settings-form"
      onSubmit={handleSubmit((values) =>
        commit(async () => {
          const saved = await adapter.saveSiteSettingsDraft(values);
          reset(saved);
        }, "บันทึกการตั้งค่าร่างในเดโมแล้ว"),
      )}
    >
      <Card className="detail-card">
        <CardHeader>
          <CardTitle>ข้อมูลติดต่อ</CardTitle>
          <CardDescription>
            ช่องทางติดต่อที่จะนำไปแสดงเมื่อเชื่อมกับหน้าร้าน
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup className="editor-pair">
            <TextField
              label="อีเมลติดต่อ"
              type="email"
              error={errors.conciergeEmail?.message}
              {...register("conciergeEmail")}
            />
            <TextField
              label="LINE ID"
              error={errors.conciergeLineId?.message}
              {...register("conciergeLineId")}
            />
          </FieldGroup>
        </CardContent>
      </Card>
      <Card className="detail-card">
        <CardHeader>
          <CardTitle>SEO เริ่มต้น</CardTitle>
          <CardDescription>
            ข้อมูลไทยและอังกฤษสำหรับหน้าที่ยังไม่มี SEO เฉพาะหน้า
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <FieldGroup className="editor-pair">
              <TextField
                label="ชื่อเว็บไซต์ภาษาไทย"
                error={errors.siteNameTh?.message}
                {...register("siteNameTh")}
              />
              <TextField
                label="ชื่อเว็บไซต์ภาษาอังกฤษ"
                error={errors.siteNameEn?.message}
                {...register("siteNameEn")}
              />
            </FieldGroup>
            <Field data-invalid={!!errors.defaultMetaDescriptionTh}>
              <FieldLabel htmlFor={th}>คำอธิบายภาษาไทย</FieldLabel>
              <Textarea
                id={th}
                maxLength={300}
                aria-invalid={!!errors.defaultMetaDescriptionTh}
                {...register("defaultMetaDescriptionTh")}
              />
              <FieldError
                errors={
                  errors.defaultMetaDescriptionTh
                    ? [errors.defaultMetaDescriptionTh]
                    : []
                }
              />
            </Field>
            <Field data-invalid={!!errors.defaultMetaDescriptionEn}>
              <FieldLabel htmlFor={en}>คำอธิบายภาษาอังกฤษ</FieldLabel>
              <Textarea
                id={en}
                maxLength={300}
                aria-invalid={!!errors.defaultMetaDescriptionEn}
                {...register("defaultMetaDescriptionEn")}
              />
              <FieldError
                errors={
                  errors.defaultMetaDescriptionEn
                    ? [errors.defaultMetaDescriptionEn]
                    : []
                }
              />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
      <ErrorAlert message={error} />
      <div className="settings-actions">
        <span role="status">
          {isDirty ? "มีการเปลี่ยนแปลงที่ยังไม่บันทึก" : "ร่างการตั้งค่าถูกบันทึกแล้ว"}
        </span>
        <Button
          type="button"
          variant="outline"
          disabled={!isDirty || busy}
          onClick={() => reset()}
        >
          ยกเลิกการแก้ไข
        </Button>
        <Button type="submit" disabled={!isDirty || busy}>
          <Save data-icon="inline-start" />
          {busy ? "กำลังบันทึก…" : "บันทึกร่าง"}
        </Button>
      </div>
    </form>
  );
}
