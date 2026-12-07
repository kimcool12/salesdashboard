"use client";

import { useMemo, useState } from "react";
import { DashboardTemplate } from "@/components/templates/DashboardTemplate";
import { DashboardControls } from "@/components/organisms/DashboardControls";
import { DashboardHeader } from "@/components/organisms/DashboardHeader";
import { SalesChart } from "@/components/organisms/SalesChart";
import { SalesTable } from "@/components/organisms/SalesTable";
import { StatsGrid } from "@/components/organisms/StatsGrid";
import { useSalesData } from "@/hooks/useSalesData";
import { aggregateMonthly } from "@/lib/sales";
import type { ChartType, Year } from "@/types/sales";

/** Owns the dashboard state and wires data into the presentational parts. */
export function SalesDashboard() {
  const [year, setYear] = useState<Year>(2024);
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [thresholdInput, setThresholdInput] = useState("");

  const { records, loading, error } = useSalesData(year);

  const threshold = Math.max(0, Number(thresholdInput) || 0);
  const allMonths = useMemo(() => aggregateMonthly(records), [records]);
  const visible = useMemo(
    () => allMonths.filter((m) => m.total >= threshold),
    [allMonths, threshold],
  );

  return (
    <DashboardTemplate
      header={<DashboardHeader />}
      controls={
        <DashboardControls
          year={year}
          onYearChange={setYear}
          chartType={chartType}
          onChartTypeChange={setChartType}
          threshold={thresholdInput}
          onThresholdChange={setThresholdInput}
        />
      }
      stats={
        error ? (
          <p role="alert" className="rounded-lg bg-white p-5 text-sm ring-1 ring-line">
            Could not load sales: {error}. Check your connection and try again.
          </p>
        ) : loading ? (
          <p className="text-sm text-muted">Loading {year} sales…</p>
        ) : (
          <StatsGrid monthly={visible} allMonths={allMonths.length} />
        )
      }
      chart={
        records.length === 0 ? (
          <div className="h-[400px] rounded-lg bg-white ring-1 ring-line" aria-hidden />
        ) : (
          <SalesChart type={chartType} year={year} data={visible} threshold={threshold} />
        )
      }
      table={records.length === 0 ? null : <SalesTable data={visible} />}
    />
  );
}
