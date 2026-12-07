import { Card } from "@/components/atoms/Card";
import { formatCurrency } from "@/lib/sales";
import { CATEGORIES, type MonthlySales } from "@/types/sales";

export function SalesTable({ data }: { data: MonthlySales[] }) {
  return (
    <Card title="Monthly figures">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm tabular-nums">
          <thead className="text-muted">
            <tr className="border-b border-line">
              <th className="py-2 pr-4 font-medium">Month</th>
              {CATEGORIES.map((c) => (
                <th key={c} className="py-2 pr-4 text-right font-medium">{c}</th>
              ))}
              <th className="py-2 text-right font-medium">Total</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => (
              <tr key={row.month} className="border-b border-line/60 last:border-0">
                <td className="py-2 pr-4">{row.month}</td>
                {CATEGORIES.map((c) => (
                  <td key={c} className="py-2 pr-4 text-right">{formatCurrency(row[c])}</td>
                ))}
                <td className="py-2 text-right font-semibold">{formatCurrency(row.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
