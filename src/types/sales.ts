export const YEARS = [2024, 2023, 2022] as const;
export type Year = (typeof YEARS)[number];

export const CATEGORIES = ["Technology", "Furniture", "Office Supplies"] as const;
export type Category = (typeof CATEGORIES)[number];

export type ChartType = "bar" | "line" | "pie";

/** One row, shaped like a line in a Kaggle "Superstore Sales" export. */
export interface SalesRecord {
  year: Year;
  month: number; // 1-12
  category: Category;
  sales: number;
}

export interface MonthlySales extends Record<Category, number> {
  month: string;
  total: number;
}

export function isYear(value: number): value is Year {
  return (YEARS as readonly number[]).includes(value);
}
