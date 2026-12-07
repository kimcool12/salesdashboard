import { StatCard } from "@/components/molecules/StatCard";
import { formatCurrency } from "@/lib/sales";
import type { MonthlySales } from "@/types/sales";

type StatsGridProps = { monthly: MonthlySales[]; allMonths: number };

export function StatsGrid({ monthly, allMonths }: StatsGridProps) {
  const total = monthly.reduce((sum, m) => sum + m.total, 0);
  const best = monthly.reduce<MonthlySales | null>(
    (top, m) => (top === null || m.total > top.total ? m : top),
    null,
  );

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard label="Total sales" value={formatCurrency(total)} />
      <StatCard
        label="Average per month"
        value={monthly.length ? formatCurrency(total / monthly.length) : "–"}
      />
      <StatCard
        label="Best month"
        value={best ? best.month : "–"}
        hint={best ? formatCurrency(best.total) : undefined}
      />
      <StatCard label="Months shown" value={`${monthly.length} of ${allMonths}`} />
    </div>
  );
}
