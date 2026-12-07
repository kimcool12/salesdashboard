"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCompact, formatCurrency } from "@/lib/sales";
import { THRESHOLD_COLOR, TOTAL_COLOR } from "@/lib/theme";
import type { MonthlySales } from "@/types/sales";

type Props = { data: MonthlySales[]; threshold: number };

export function BarChartView({ data, threshold }: Props) {
  return (
    <ResponsiveContainer width="100%" height={340}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#d5dde3" />
        <XAxis dataKey="month" tickLine={false} />
        <YAxis tickFormatter={formatCompact} tickLine={false} axisLine={false} width={52} />
        <Tooltip formatter={(v) => formatCurrency(Number(v))} cursor={{ fill: "#12263a10" }} />
        {threshold > 0 && (
          <ReferenceLine y={threshold} stroke={THRESHOLD_COLOR} strokeDasharray="4 4" />
        )}
        <Bar dataKey="total" name="Sales" fill={TOTAL_COLOR} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
