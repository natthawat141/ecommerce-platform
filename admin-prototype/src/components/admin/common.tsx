import type { ReactNode } from "react";
import { Ellipsis, Search, SearchX } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { orderLabels, paymentLabels } from "@/lib/presentation";

const labels = {
  ...orderLabels,
  ...paymentLabels,
  published: "เผยแพร่แล้ว",
  draft: "ฉบับร่าง",
  sellable: "ขายได้",
  on_hold: "พักตรวจ",
  active: "ใช้งานอยู่",
  ended: "สิ้นสุดแล้ว",
  unfulfilled: "ยังไม่จัดสินค้า",
};
export function Status({ value }: { value: keyof typeof labels }) {
  return (
    <Badge variant="outline" className="status-badge" data-status={value}>
      <span aria-hidden="true" />
      {labels[value]}
    </Badge>
  );
}

export function PageTitle({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-title">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action && <div className="page-actions">{action}</div>}
    </div>
  );
}

export function SearchBox({
  value,
  onChange,
  label,
}: {
  value: string;
  onChange: (text: string) => void;
  label: string;
}) {
  return (
    <InputGroup className="search-box">
      <InputGroupAddon>
        <Search />
      </InputGroupAddon>
      <InputGroupInput
        type="search"
        aria-label={label}
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </InputGroup>
  );
}

export function Toolbar({
  tabs,
  value,
  onTab,
  children,
}: {
  tabs?: readonly (readonly [string, string])[];
  value?: string;
  onTab?: (tab: string) => void;
  children?: ReactNode;
}) {
  return (
    <div className="list-toolbar">
      {tabs && (
        <ToggleGroup
          type="single"
          value={value}
          onValueChange={(tab) => {
            if (tab) onTab?.(tab);
          }}
          className="list-filters"
          aria-label="กรองรายการ"
        >
          {tabs.map(([id, label]) => (
            <ToggleGroupItem key={id} value={id}>
              {label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      )}
      {children}
    </div>
  );
}

export function ListCard({ children }: { children: ReactNode }) {
  return (
    <Card className="list-card">
      <CardContent className="list-body">{children}</CardContent>
    </Card>
  );
}

export function NoResults({
  text = "ลองเปลี่ยนคำค้นหาหรือตัวกรอง",
}: {
  text?: string;
}) {
  return (
    <Empty className="list-empty">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <SearchX />
        </EmptyMedia>
        <EmptyTitle>ไม่พบรายการ</EmptyTitle>
        <EmptyDescription>{text}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}

export function RowMenu({
  label,
  action,
  onAction,
}: {
  label: string;
  action: string;
  onAction: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={label}>
          <Ellipsis />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuItem onSelect={onAction}>{action}</DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ListFooter({
  visible,
  total,
  unit = "รายการ",
}: {
  visible: number;
  total: number;
  unit?: string;
}) {
  return (
    <div className="list-footer">
      แสดง {visible} จาก {total} {unit}
    </div>
  );
}
