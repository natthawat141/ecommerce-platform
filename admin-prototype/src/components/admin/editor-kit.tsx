import {
  useId,
  useState,
  type ComponentProps,
  type FormEvent,
  type ReactNode,
} from "react";
import { AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

export function EditorHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <SheetHeader className="editor-header">
      <SheetTitle>{title}</SheetTitle>
      <SheetDescription>{description}</SheetDescription>
    </SheetHeader>
  );
}

export function TextField({
  label,
  error,
  ...props
}: { label: string; error?: string } & ComponentProps<typeof Input>) {
  const id = useId();
  return (
    <Field data-disabled={props.disabled} data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? id + "-error" : undefined}
        {...props}
      />
      {error && <FieldError id={id + "-error"}>{error}</FieldError>}
    </Field>
  );
}

export function SelectField({
  label,
  name,
  options,
  defaultValue,
  value,
  onChange,
  required,
  disabled,
  error,
  placeholder = "เลือก",
}: {
  label: string;
  name: string;
  options: readonly { id: string; label: string }[];
  defaultValue?: string;
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  error?: string;
}) {
  const id = useId();
  return (
    <Field data-disabled={disabled} data-invalid={!!error}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Select
        name={name}
        value={value}
        defaultValue={defaultValue}
        onValueChange={onChange}
        required={required}
        disabled={disabled}
      >
        <SelectTrigger
          id={id}
          className="w-full"
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : undefined}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((item) => (
              <SelectItem key={item.id} value={item.id}>
                {item.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
      {error && <FieldError id={id + "-error"}>{error}</FieldError>}
    </Field>
  );
}

export function EditorActions({
  close,
  submit,
  busy = false,
  secondary,
}: {
  close: () => void;
  submit?: string;
  busy?: boolean;
  secondary?: ReactNode;
}) {
  return (
    <SheetFooter className="editor-actions">
      <Button variant="outline" type="button" onClick={close}>
        ปิด
      </Button>
      {secondary}
      {submit && (
        <Button type="submit" disabled={busy}>
          {busy ? "กำลังบันทึก…" : submit}
        </Button>
      )}
    </SheetFooter>
  );
}

export function ErrorAlert({ message }: { message: string }) {
  return message ? (
    <Alert variant="destructive" role="alert">
      <AlertCircle />
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  ) : null;
}

export function useEditorAction(afterSave: () => Promise<void>) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function run(
    event: FormEvent<HTMLFormElement>,
    action: (data: FormData) => Promise<unknown>,
    success: string,
  ) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    await commit(() => action(data), success);
  }
  async function commit(action: () => Promise<unknown>, success: string) {
    if (busy) return;
    try {
      setBusy(true);
      setError("");
      await action();
      await afterSave();
      toast.success(success);
    } catch (failure) {
      setError(
        failure instanceof Error ? failure.message : "บันทึกไม่ได้ กรุณาลองอีกครั้ง",
      );
    } finally {
      setBusy(false);
    }
  }
  return { busy, error, run, commit };
}

export const fieldText = (data: FormData, key: string) =>
  String(data.get(key) ?? "").trim();
