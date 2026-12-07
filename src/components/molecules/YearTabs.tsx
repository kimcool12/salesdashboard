import { Button } from "@/components/atoms/Button";
import type { Year } from "@/types/sales";

type YearTabsProps = {
  years: readonly Year[];
  value: Year;
  onChange: (year: Year) => void;
};

export function YearTabs({ years, value, onChange }: YearTabsProps) {
  return (
    <div role="group" aria-label="Year" className="flex gap-2">
      {years.map((year) => (
        <Button key={year} active={year === value} onClick={() => onChange(year)}>
          {year}
        </Button>
      ))}
    </div>
  );
}
