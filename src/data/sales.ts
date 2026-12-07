import type { Category, SalesRecord, Year } from "@/types/sales";
import { CATEGORIES, YEARS } from "@/types/sales";

/**
 * Mock data modelled on the Kaggle "Superstore Sales" dataset
 * (Order Date, Category, Sales). It is generated with a seeded random
 * number generator, so every run returns the same numbers.
 */

function mulberry32(seed: number) {
  let s = seed;
  return () => {
    let t = (s += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BASE: Record<Category, number> = {
  Technology: 38000,
  Furniture: 30000,
  "Office Supplies": 26000,
};

// Retail seasonality: strong September and November/December.
const SEASON = [0.7, 0.65, 0.85, 0.8, 0.82, 0.9, 0.85, 0.9, 1.25, 1.0, 1.4, 1.45];

const GROWTH: Record<Year, number> = { 2022: 1, 2023: 1.08, 2024: 1.17 };

function buildRecords(): SalesRecord[] {
  const rows: SalesRecord[] = [];
  for (const year of YEARS) {
    const rand = mulberry32(year);
    for (let month = 1; month <= 12; month++) {
      for (const category of CATEGORIES) {
        const noise = 0.85 + rand() * 0.3;
        const sales = Math.round(
          BASE[category] * SEASON[month - 1] * GROWTH[year] * noise,
        );
        rows.push({ year, month, category, sales });
      }
    }
  }
  return rows;
}

const ALL_RECORDS = buildRecords();

export function getSalesRecords(year: Year): SalesRecord[] {
  return ALL_RECORDS.filter((r) => r.year === year);
}
