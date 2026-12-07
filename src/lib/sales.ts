import type { MonthlySales } from "@/types/sales";
import { CATEGORIES, type SalesRecord } from "@/types/sales";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function aggregateMonthly(records: SalesRecord[]): MonthlySales[] {
  const rows: MonthlySales[] = MONTHS.map((month) => ({
    month,
    total: 0,
    Technology: 0,
    Furniture: 0,
    "Office Supplies": 0,
  }));
  for (const r of records) {
    const row = rows[r.month - 1];
    row[r.category] += r.sales;
    row.total += r.sales;
  }
  return rows;
}

export function categoryTotals(monthly: MonthlySales[]) {
  return CATEGORIES.map((name) => ({
    name,
    value: monthly.reduce((sum, m) => sum + m[name], 0),
  }));
}

export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export const formatCompact = (value: number) => `$${Math.round(value / 1000)}k`;
