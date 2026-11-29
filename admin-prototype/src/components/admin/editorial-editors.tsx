import { useId, useState } from "react";
import { Eye, FilePenLine } from "lucide-react";
import type { Content, ContentType, Medium, Workspace } from "@/domain";
import { adapter } from "@/mock-adapter";
import { contentTypes } from "@/lib/presentation";
import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  EditorActions,
  EditorHeader,
  ErrorAlert,
  fieldText,
  SelectField,
  TextField,
  useEditorAction,
} from "./editor-kit";

function BodyField({
  label,
  name,
  value,
  onChange,
  disabled,
  lang,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  disabled: boolean;
  lang: "th" | "en";
}) {
  const id = useId();
  return (
    <Field data-disabled={disabled}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Textarea
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required
        maxLength={6000}
        disabled={disabled}
        lang={lang}
      />
    </Field>
  );
}

export function ContentEditor({
  data,
  record,
  defaultType,
  close,
  afterSave,
}: {
  data: Workspace;
  record?: Content;
  defaultType?: ContentType;
  close: () => void;
  afterSave: () => Promise<void>;
}) {
  const { busy, error, run } = useEditorAction(afterSave);
  const readOnly = record?.status === "published";
  const [type, setType] = useState<ContentType>(
    record?.type ?? defaultType ?? "page",
  );
  const [titleTh, setTitleTh] = useState(record?.titleTh ?? "");
  const [titleEn, setTitleEn] = useState(record?.titleEn ?? "");
  const [bodyTh, setBodyTh] = useState(record?.bodyTh ?? "");
  const [bodyEn, setBodyEn] = useState(record?.bodyEn ?? "");
  const [imageId, setImageId] = useState(record?.imageId ?? "none");
  const [showPreview, setShowPreview] = useState(false);
  const [language, setLanguage] = useState("th");
  const image = data.media.find((item) => item.id === imageId);

  return (
    <>
      <EditorHeader
        title={record?.titleTh ?? "สร้างเนื้อหาร่าง"}
        description={
          readOnly ? "เนื้อหาที่เผยแพร่แล้ว" : "แก้เนื้อหาไทย–อังกฤษและดูตัวอย่างก่อนบันทึก"
        }
      />
      <form
        className="editor-form"
        onSubmit={(event) => {
          if (showPreview) {
            event.preventDefault();
            return;
          }
          void run(
            event,
            (form) => {
              if (
                ![titleTh, titleEn, bodyTh, bodyEn].every((text) => text.trim())
              )
                throw new Error("กรอกหัวข้อและเนื้อหาให้ครบทั้งสองภาษา");
              const commerceSku =
                type === "product_story"
                  ? fieldText(form, "commerceSku")
                  : null;
              if (type === "product_story" && !commerceSku)
                throw new Error("เลือก SKU ที่จะเชื่อม");
              return adapter.saveContentDraft(
                {
                  type,
                  titleTh: titleTh.trim(),
                  titleEn: titleEn.trim(),
                  bodyTh: bodyTh.trim(),
                  bodyEn: bodyEn.trim(),
                  imageId: imageId === "none" ? null : imageId,
                  commerceSku,
                  slug: fieldText(form, "slug"),
                  seoTitle: fieldText(form, "seoTitle"),
                  seoDescription: fieldText(form, "seoDescription"),
                },
                record?.id ?? null,
              );
            },
            "บันทึกเนื้อหาร่างในเดโมแล้ว",
          );
        }}
      >
        <div className="editor-scroll" hidden={showPreview}>
          <FieldGroup>
            <SelectField
              name="type"
              label="ประเภทเนื้อหา"
              options={Object.entries(contentTypes)
                .filter(([key]) => !record || key === record.type)
                .map(([key, label]) => ({ id: key, label }))}
              value={type}
              onChange={(value) => setType(value as ContentType)}
              disabled={readOnly}
            />
            <FieldGroup className="editor-pair">
              <TextField
                label="หัวข้อไทย"
                name="titleTh"
                value={titleTh}
                onChange={(event) => setTitleTh(event.target.value)}
                required
                maxLength={120}
                disabled={readOnly}
              />
              <TextField
                label="หัวข้ออังกฤษ"
                name="titleEn"
                value={titleEn}
                onChange={(event) => setTitleEn(event.target.value)}
                required
                maxLength={120}
                disabled={readOnly}
                lang="en"
              />
              <BodyField
                label="เนื้อหาไทย"
                name="bodyTh"
                value={bodyTh}
                onChange={setBodyTh}
                disabled={readOnly}
                lang="th"
              />
              <BodyField
                label="เนื้อหาอังกฤษ"
                name="bodyEn"
                value={bodyEn}
                onChange={setBodyEn}
                disabled={readOnly}
                lang="en"
              />
            </FieldGroup>
            <SelectField
              name="imageId"
              label="รูปประกอบ"
              options={[
                { id: "none", label: "ไม่ใช้รูป" },
                ...data.media.map((item) => ({
                  id: item.id,
                  label: item.filename,
                })),
              ]}
              value={imageId}
              onChange={setImageId}
              disabled={readOnly}
            />
            {type === "product_story" && (
              <SelectField
                name="commerceSku"
                label="เชื่อมกับ SKU"
                options={data.products.map((item) => ({
                  id: item.sku,
                  label: item.name + " · " + item.sku,
                }))}
                defaultValue={record?.commerceSku ?? undefined}
                required
                disabled={readOnly}
              />
            )}
            <Separator />
            <h3 className="editor-subheading">URL และ SEO</h3>
            <TextField
              label="Slug"
              name="slug"
              defaultValue={record?.slug}
              required
              maxLength={100}
              pattern="[a-z0-9]+(?:-[a-z0-9]+)*"
              disabled={readOnly}
            />
            <TextField
              label="SEO Title"
              name="seoTitle"
              defaultValue={record?.seoTitle}
              maxLength={120}
              disabled={readOnly}
            />
            <TextField
              label="SEO Description"
              name="seoDescription"
              defaultValue={record?.seoDescription}
              maxLength={300}
              disabled={readOnly}
            />
          </FieldGroup>
          <ErrorAlert message={error} />
        </div>
        {showPreview && (
          <div className="editor-scroll">
            <ToggleGroup
              type="single"
              value={language}
              onValueChange={(value) => {
                if (value) setLanguage(value);
              }}
              variant="outline"
              aria-label="ภาษาตัวอย่าง"
            >
              <ToggleGroupItem value="th">ไทย</ToggleGroupItem>
              <ToggleGroupItem value="en">English</ToggleGroupItem>
            </ToggleGroup>
            <article className="content-preview" lang={language}>
              {image && <img src={image.url} alt={image.alt} />}
              <div>
                <h3>
                  {(language === "th" ? titleTh : titleEn) ||
                    (language === "th" ? "ยังไม่ได้กรอกหัวข้อ" : "Untitled")}
                </h3>
                <p>{language === "th" ? bodyTh : bodyEn}</p>
              </div>
            </article>
          </div>
        )}
        <EditorActions
          close={close}
          busy={busy}
          submit={readOnly || showPreview ? undefined : "บันทึกร่าง"}
          secondary={
            <Button
              type="button"
              variant="outline"
              aria-pressed={showPreview}
              onClick={() => setShowPreview((value) => !value)}
            >
              {showPreview ? (
                <FilePenLine data-icon="inline-start" />
              ) : (
                <Eye data-icon="inline-start" />
              )}
              {showPreview ? "กลับไปแก้ไข" : "ดูตัวอย่าง"}
            </Button>
          }
        />
      </form>
    </>
  );
}

export function MediaEditor({
  record,
  close,
  afterSave,
}: {
  record?: Medium;
  close: () => void;
  afterSave: () => Promise<void>;
}) {
  const { busy, error, run } = useEditorAction(afterSave);
  return (
    <>
      <EditorHeader
        title={record ? "แก้คำอธิบายรูป" : "เพิ่มรูป"}
        description={
          record?.filename ?? "รองรับ JPG, PNG และ WebP ขนาดไม่เกิน 5 MB"
        }
      />
      <form
        className="editor-form"
        onSubmit={(event) =>
          void run(
            event,
            async (data) => {
              const alt = fieldText(data, "alt");
              if (!alt) throw new Error("กรอกคำอธิบายรูป");
              if (record) {
                await adapter.updateMediaAlt(record.id, alt);
                return;
              }
              const file = data.get("file");
              if (!(file instanceof File) || !file.size)
                throw new Error("เลือกรูป");
              await adapter.addMedia(file, alt);
            },
            "บันทึกรูปในเดโมแล้ว",
          )
        }
      >
        <div className="editor-scroll">
          {record && (
            <img className="editor-image" src={record.url} alt={record.alt} />
          )}
          <FieldGroup>
            {!record && (
              <TextField
                label="ไฟล์รูป"
                name="file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required
              />
            )}
            <TextField
              label="คำอธิบายรูป (Alt Text)"
              name="alt"
              defaultValue={record?.alt}
              required
              maxLength={240}
            />
          </FieldGroup>
          <ErrorAlert message={error} />
        </div>
        <EditorActions
          close={close}
          busy={busy}
          submit={record ? "บันทึกคำอธิบาย" : "เพิ่มรูปในเดโม"}
        />
      </form>
    </>
  );
}
