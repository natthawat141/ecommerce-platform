import type { ReactNode } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function MetricCard({
  label,
  value,
  action,
  icon,
  selected = false,
  description,
}: {
  label: string;
  value: string;
  action?: ReactNode;
  icon?: ReactNode;
  selected?: boolean;
  description?: string;
}) {
  return (
    <Card className="compact-metric" data-selected={selected}>
      <CardHeader>
        <CardTitle>{label}</CardTitle>
        {icon && <span className="metric-figure">{icon}</span>}
      </CardHeader>
      <CardContent>
        <strong>{value}</strong>
        {description && <p>{description}</p>}
        {action}
      </CardContent>
    </Card>
  );
}
