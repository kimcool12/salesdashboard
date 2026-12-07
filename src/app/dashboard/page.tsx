import type { Metadata } from "next";
import { SalesDashboard } from "@/components/organisms/SalesDashboard";

export const metadata: Metadata = { title: "Sales dashboard" };

export default function DashboardPage() {
  return <SalesDashboard />;
}
