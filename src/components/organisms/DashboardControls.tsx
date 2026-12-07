import { ChartTypeSwitcher } from "@/components/molecules/ChartTypeSwitcher";
import { ThresholdFilter } from "@/components/molecules/ThresholdFilter";
import { YearTabs } from "@/components/molecules/YearTabs";
import { YEARS, type ChartType, type Year } from "@/types/sales";

type DashboardControlsProps = {
  year: Year;
  onYearChange: (year: Year) => void;
  chartType: ChartType;
  onChartTypeChange: (type: ChartType) => void;
  threshold: string;
  onThresholdChange: (value: string) => void;
};

export function DashboardControls(props: DashboardControlsProps) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 rounded-lg bg-white p-5 ring-1 ring-line">
      <YearTabs years={YEARS} value={props.year} onChange={props.onYearChange} />
      <ThresholdFilter value={props.threshold} onChange={props.onThresholdChange} />
      <ChartTypeSwitcher value={props.chartType} onChange={props.onChartTypeChange} />
    </div>
  );
}
