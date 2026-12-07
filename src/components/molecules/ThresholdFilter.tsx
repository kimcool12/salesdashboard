import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";

type ThresholdFilterProps = {
  value: string;
  onChange: (value: string) => void;
};

export function ThresholdFilter({ value, onChange }: ThresholdFilterProps) {
  return (
    <div className="flex items-end gap-2">
      <Input
        id="threshold"
        label="Minimum monthly sales (USD)"
        type="number"
        inputMode="numeric"
        min={0}
        step={5000}
        placeholder="For example 100000"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-56"
      />
      <Button onClick={() => onChange("")} disabled={value === ""}>
        Clear
      </Button>
    </div>
  );
}
