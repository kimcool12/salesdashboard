import { Button } from "@/components/atoms/Button";
import type { ChartType } from "@/types/sales";

const OPTIONS: { value: ChartType; label: string }[] = [
  { value: "bar", label: "Bar" },
  { value: "line", label: "Line" },
  { value: "pie", label: "Pie" },
];

type ChartTypeSwitcherProps = {
  value: ChartType;
  onChange: (type: ChartType) => void;
};

export function ChartTypeSwitcher({ value, onChange }: ChartTypeSwitcherProps) {
  return (
    <div role="group" aria-label="Chart type" className="flex gap-2">
      {OPTIONS.map((option) => (
        <Button
          key={option.value}
          active={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
