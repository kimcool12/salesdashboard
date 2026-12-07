export function DashboardHeader() {
  return (
    <div>
      <h1 className="font-display text-3xl font-semibold tracking-tight">Sales dashboard</h1>
      <p className="mt-1 max-w-prose text-muted">
        Monthly sales for 2022, 2023 and 2024. Pick a year, switch the chart,
        and set a minimum to see only your stronger months.
      </p>
    </div>
  );
}
