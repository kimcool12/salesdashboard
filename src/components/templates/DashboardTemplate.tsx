import type { ReactNode } from "react";

type DashboardTemplateProps = {
  header: ReactNode;
  controls: ReactNode;
  stats: ReactNode;
  chart: ReactNode;
  table: ReactNode;
};

/** Layout only: it decides where things go, not what they show. */
export function DashboardTemplate({ header, controls, stats, chart, table }: DashboardTemplateProps) {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6">
      {header}
      {controls}
      {stats}
      {chart}
      {table}
    </main>
  );
}
