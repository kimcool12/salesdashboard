type StatCardProps = { label: string; value: string; hint?: string };

export function StatCard({ label, value, hint }: StatCardProps) {
  return (
    <div className="rounded-lg bg-white p-5 ring-1 ring-line">
      <p className="text-sm text-muted">{label}</p>
      <p className="mt-1 font-display text-2xl font-semibold tabular-nums">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
