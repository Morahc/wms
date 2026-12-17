"use client";

import { Pie, PieChart } from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { shipmentsByStatus, shipmentsThisMonth } from "../data";

const chartConfig = {
  count: { label: "Shipments" },
  delivered: { label: "Delivered", color: "var(--chart-3)" },
  in_transit: { label: "In transit", color: "var(--chart-1)" },
  pending: { label: "Pending", color: "var(--chart-4)" },
  cancelled: { label: "Cancelled", color: "var(--chart-5)" },
} satisfies ChartConfig;

export default function RecentShipment() {
  return (
    <Card className="flex flex-col lg:col-span-2">
      <CardHeader>
        <CardTitle>Shipments by status</CardTitle>
        <CardDescription>This month</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-center gap-6">
        <div className="relative mx-auto aspect-square w-full max-w-[220px]">
          <ChartContainer config={chartConfig} className="aspect-square w-full">
            <PieChart>
              <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel nameKey="status" />} />
              <Pie
                data={shipmentsByStatus}
                dataKey="count"
                nameKey="status"
                innerRadius="62%"
                paddingAngle={2}
                stroke="0"
              />
            </PieChart>
          </ChartContainer>
          <div className="pointer-events-none absolute inset-0 grid place-content-center text-center">
            <span className="font-display text-2xl font-extrabold">{shipmentsThisMonth}</span>
            <span className="text-xs text-muted-foreground">shipments</span>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          {shipmentsByStatus.map(({ status, count, fill }) => (
            <li key={status} className="flex items-center gap-2">
              <span className="size-2.5 shrink-0 rounded-[3px]" style={{ background: fill }} />
              <span className="text-muted-foreground">
                {chartConfig[status as keyof typeof chartConfig].label}
              </span>
              <span className="ml-auto font-mono text-xs font-medium">{count}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
