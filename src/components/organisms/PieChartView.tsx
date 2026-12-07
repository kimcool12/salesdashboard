"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { categoryTotals, formatCurrency } from "@/lib/sales";
import { CATEGORY_COLORS } from "@/lib/theme";
import type { Category, MonthlySales } from "@/types/sales";

type Props = { data: MonthlySales[] };

export function PieChartView({ data }: Props) {
  const slices = categoryTotals(data);
  return (
    <ResponsiveContainer width="100%" height={340}>
      <PieChart>
        <Pie
          data={slices}
          dataKey="value"
          nameKey="name"
          innerRadius={70}
          outerRadius={120}
          paddingAngle={2}
        >
          {slices.map((slice) => (
            <Cell key={slice.name} fill={CATEGORY_COLORS[slice.name as Category]} />
          ))}
        </Pie>
        <Tooltip formatter={(v) => formatCurrency(Number(v))} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}
