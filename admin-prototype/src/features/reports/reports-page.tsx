import { useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { PageTitle } from "@/components/admin/common";
import { MetricCard } from "@/components/patterns/metric-card";
import { fixtureDate } from "@/fixtures";
import type { Workspace } from "@/domain";
import { count, displayDate, thb } from "@/lib/presentation";
import { demoDailyMetrics } from "./demo-metrics";

const chartConfig = {
  verifiedThb: { label: "ยอดชำระที่ยืนยันในเดโม", color: "var(--chart-1)" },
} satisfies ChartConfig;
const shortDate = new Intl.DateTimeFormat("th-TH", {
  day: "numeric",
  month: "short",
  timeZone: "Asia/Bangkok",
});
const compactBaht = new Intl.NumberFormat("th-TH", {
  style: "currency",
  currency: "THB",
  notation: "compact",
  maximumFractionDigits: 1,
});
const labelDate = (date: string) =>
  shortDate.format(new Date(date + "T06:00:00Z"));

export function ReportsPage({ data }: { data: Workspace }) {
  const [days, setDays] = useState<7 | 30>(7);
  const { daily, totals, start, end } = demoDailyMetrics(
    data.orders,
    fixtureDate,
    days,
  );
  return (
    <>
      <PageTitle
        title="รายงานร้านค้า"
        description={
          displayDate(start) + " ถึง " + displayDate(end) + " · เวลาไทย"
        }
        action={
          <ToggleGroup
            type="single"
            variant="outline"
            value={String(days)}
            onValueChange={(value) => {
              if (value === "7" || value === "30")
                setDays(value === "7" ? 7 : 30);
            }}
            aria-label="ช่วงเวลารายงาน"
          >
            <ToggleGroupItem value="7">7 วัน</ToggleGroupItem>
            <ToggleGroupItem value="30">30 วัน</ToggleGroupItem>
          </ToggleGroup>
        }
      />
      <div className="metric-grid">
        <MetricCard label="ยอดชำระที่ยืนยัน" value={thb(totals.verifiedThb)} />
        <MetricCard label="คำสั่งซื้อในช่วง" value={count(totals.orders)} />
        <MetricCard label="คำสั่งซื้อชำระแล้ว" value={count(totals.verified)} />
        <MetricCard
          label="เฉลี่ยต่อคำสั่งซื้อที่ชำระ"
          value={totals.averageThb === null ? "—" : thb(totals.averageThb)}
        />
      </div>
      <Card className="detail-card">
        <CardHeader>
          <CardTitle>ยอดชำระที่ยืนยันตามวันสั่งซื้อ</CardTitle>
          <CardDescription>
            รวมยอดคำสั่งซื้อตัวอย่างที่มีสถานะยืนยันแล้ว หน่วยบาท
          </CardDescription>
        </CardHeader>
        <CardContent>
          {totals.verified ? (
            <ChartContainer config={chartConfig} className="report-chart">
              <AreaChart
                accessibilityLayer
                data={daily}
                margin={{ left: 6, right: 12, top: 12, bottom: 4 }}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickFormatter={labelDate}
                  tickLine={false}
                  minTickGap={24}
                />
                <YAxis
                  domain={[0, "auto"]}
                  tickFormatter={(value) => compactBaht.format(Number(value))}
                  tickLine={false}
                  width={62}
                />
                <ChartTooltip
                  content={
                    <ChartTooltipContent
                      labelFormatter={(value) => displayDate(String(value))}
                      formatter={(value) => <>{thb(Number(value))}</>}
                    />
                  }
                />
                <Area
                  dataKey="verifiedThb"
                  type="linear"
                  fill="var(--color-verifiedThb)"
                  fillOpacity={0.13}
                  stroke="var(--color-verifiedThb)"
                  strokeWidth={2}
                  isAnimationActive={false}
                />
              </AreaChart>
            </ChartContainer>
          ) : (
            <p className="list-footer">ไม่พบคำสั่งซื้อที่ยืนยันการชำระในช่วงที่เลือก</p>
          )}
          <details className="report-table">
            <summary>ดูข้อมูลรายวันแบบตาราง</summary>
            <Table aria-label="ยอดชำระรายวัน">
              <TableHeader>
                <TableRow>
                  <TableHead>วันที่</TableHead>
                  <TableHead className="text-right">คำสั่งซื้อ</TableHead>
                  <TableHead className="text-right">ชำระแล้ว</TableHead>
                  <TableHead className="text-right">ยอดชำระที่ยืนยัน</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {daily.map((row) => (
                  <TableRow key={row.date}>
                    <TableCell>{displayDate(row.date)}</TableCell>
                    <TableCell className="text-right numeric">
                      {row.orders}
                    </TableCell>
                    <TableCell className="text-right numeric">
                      {row.verified}
                    </TableCell>
                    <TableCell className="money-cell">
                      {thb(row.verifiedThb)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </details>
        </CardContent>
      </Card>
    </>
  );
}
