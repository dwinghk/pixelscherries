import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/PageHeader";
import { KpiStatCard } from "@/components/ui/kpi-stat-card";
import { ChartCard } from "@/components/ui/chart-card";
import { DeviceDonut, SessionsBar, TrafficAreaChart } from "./charts";

export default function AnalyticsPage() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader title={t("dashboards.title")} description="Realtime overview of your product" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiStatCard label={t("dashboards.users")} value="12,480" delta="+8.2%" trend="up" />
        <KpiStatCard label={t("dashboards.sessions")} value="34,210" delta="+2.4%" trend="up" />
        <KpiStatCard label={t("dashboards.conversion")} value="3.9%" delta="-0.4%" trend="down" />
        <KpiStatCard label={t("dashboards.revenue")} value="$42,500" delta="+12.1%" trend="up" />
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard title="Traffic" subtitle="Daily visits">
            <TrafficAreaChart />
          </ChartCard>
        </div>
        <ChartCard title="Devices" subtitle="Share">
          <DeviceDonut />
        </ChartCard>
      </div>
      <div className="mt-4">
        <ChartCard title="Sessions" subtitle="Daily sessions">
          <SessionsBar />
        </ChartCard>
      </div>
    </div>
  );
}
