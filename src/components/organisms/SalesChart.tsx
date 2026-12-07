"use client";

import { Card } from "@/components/atoms/Card";
import { BarChartView } from "@/components/organisms/BarChartView";
import { LineChartView } from "@/components/organisms/LineChartView";
import { PieChartView } from "@/components/organisms/PieChartView";
import type { ChartType, MonthlySales, Year } from "@/types/sales";

type Props = {
  type: ChartType;
  year: Year;
  data: MonthlySales[];
  threshold: number;
};

const TITLES: Record<ChartType, string> = {
  bar: "Sales by month",
  line: "Sales trend",
  pie: "Sales by category",
};

export function SalesChart({ type, year, data, threshold }: Props) {
  return (
    <Card title={`${TITLES[type]}, ${year}`}>
      {data.length === 0 ? (
        <p className="py-16 text-center text-muted">
          No month reaches this minimum. Lower the amount or clear the filter.
        </p>
      ) : type === "bar" ? (
        <BarChartView data={data} threshold={threshold} />
      ) : type === "line" ? (
        <LineChartView data={data} threshold={threshold} />
      ) : (
        <PieChartView data={data} />
      )}
    </Card>
  );
}
