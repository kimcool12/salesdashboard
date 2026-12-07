"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatCompact, formatCurrency } from "@/lib/sales";
import { CATEGORY_COLORS, THRESHOLD_COLOR, TOTAL_COLOR } from "@/lib/theme";
import { CATEGORIES, type MonthlySales } from "@/types/sales";

type Props = { data: MonthlySales[]; threshold: number };

export function LineChartView({ data, threshold }: Props) {
  return (
    <ResponsiveContainer width="100%" height={340}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#d5dde3" />
        <XAxis dataKey="month" tickLine={false} />
        <YAxis tickFormatter={formatCompact} tickLine={false} axisLine={false} width={52} />
        <Tooltip formatter={(v) => formatCurrency(Number(v))} />
        <Legend />
        {threshold > 0 && (
          <ReferenceLine y={threshold} stroke={THRESHOLD_COLOR} strokeDasharray="4 4" />
        )}
        <Line
          type="monotone"
          dataKey="total"
          name="Total"
          stroke={TOTAL_COLOR}
          strokeWidth={3}
          dot={{ r: 3 }}
        />
        {CATEGORIES.map((category) => (
          <Line
            key={category}
            type="monotone"
            dataKey={category}
            stroke={CATEGORY_COLORS[category]}
            strokeWidth={1.5}
            dot={false}
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}
