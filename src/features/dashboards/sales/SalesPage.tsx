import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Download,
  Mail,
  PauseCircle,
  TrendingUp,
  Trophy,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartCard } from "@/components/ui/chart-card";
import { KpiStatCard } from "@/components/ui/kpi-stat-card";
import { CircularProgress, Progress } from "@/components/ui/progress";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/toast-provider";
import { cn } from "@/lib/cn";
import { RevenueTargetChart } from "./charts";
import {
  activities,
  deals,
  leaderboard,
  pipelineStages,
  quotaSegments,
  revenueSeries,
  salesKpis,
  stalledDeals,
  type ActivityType,
  type Deal,
  type DealStage,
  type Rep,
  type RevenueRange,
} from "./data";

const rangeOptions: { value: RevenueRange; label: string }[] = [
  { value: "month", label: "Month" },
  { value: "quarter", label: "Quarter" },
  { value: "year", label: "Year" },
];

const stageVariant: Record<DealStage, "info" | "brand" | "warning" | "success" | "danger"> = {
  Qualified: "info",
  Proposal: "brand",
  Negotiation: "warning",
  "Closed won": "success",
  "Closed lost": "danger",
};

function QuotaCard() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Quota attainment</CardTitle>
          <p className="mt-0.5 text-xs text-subtle-foreground">Progress toward $1.65M target</p>
        </div>
        <Badge variant="success">On track</Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-4">
          <CircularProgress value={78} size={112} stroke={10} aria-label="Quota attainment" />
          <div className="flex flex-col gap-2 text-sm">
            <div>
              <p className="ui-micro uppercase tracking-wide text-subtle-foreground">Target</p>
              <p className="font-semibold text-foreground">$1.65M</p>
            </div>
            <div>
              <p className="ui-micro uppercase tracking-wide text-subtle-foreground">Closed</p>
              <p className="font-semibold text-foreground">$1.28M</p>
            </div>
            <div>
              <p className="ui-micro uppercase tracking-wide text-subtle-foreground">Gap</p>
              <p className="font-semibold text-foreground">$370K</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {quotaSegments.map((segment) => (
            <div key={segment.label} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="text-muted-foreground">{segment.label}</span>
                <span className="font-medium tabular-nums text-foreground">{segment.value}%</span>
              </div>
              <Progress value={segment.value} color={segment.tone} size="sm" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function PipelineCard() {
  const total = pipelineStages.reduce((sum, stage) => sum + stage.amount, 0);
  const max = Math.max(...pipelineStages.map((stage) => stage.amount));

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Pipeline by stage</CardTitle>
          <p className="mt-0.5 text-xs text-subtle-foreground">Open opportunities</p>
        </div>
        <Badge variant="info">${(total / 1000).toFixed(2)}M open</Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {pipelineStages.map((stage) => {
          const share = Math.round((stage.amount / total) * 100);
          return (
            <div key={stage.name} className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="font-medium text-foreground">{stage.name}</span>
                <span className="text-muted-foreground">{stage.value}</span>
              </div>
              <Progress value={(stage.amount / max) * 100} color={stage.tone} size="sm" />
              <div className="flex items-center justify-between ui-micro text-subtle-foreground">
                <span>{stage.deals} deals</span>
                <span>{share}% of pipeline</span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

function attainmentTone(rep: Rep) {
  if (rep.attainment >= 100) return "success" as const;
  if (rep.attainment >= 80) return "brand" as const;
  return "warning" as const;
}

function LeaderboardCard() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Team leaderboard</CardTitle>
          <p className="mt-0.5 text-xs text-subtle-foreground">Quota attainment this quarter</p>
        </div>
        <Badge variant="brand">Top 5</Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {leaderboard.map((rep, index) => (
          <div key={rep.id} className="flex items-center gap-3">
            <span
              className={cn(
                "flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                index === 0
                  ? "bg-primary-soft text-primary-text"
                  : "bg-surface-muted text-muted-foreground"
              )}
            >
              {index + 1}
            </span>
            <Avatar name={rep.name} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-medium text-foreground">{rep.name}</p>
                <p className="shrink-0 text-sm font-semibold text-foreground">{rep.revenue}</p>
              </div>
              <div className="mt-1 flex items-center gap-2">
                <Progress
                  value={Math.min(rep.attainment, 100)}
                  color={attainmentTone(rep)}
                  size="sm"
                  className="flex-1"
                  aria-label={`${rep.name} quota attainment`}
                />
                <span className="w-10 shrink-0 text-end ui-micro tabular-nums text-subtle-foreground">
                  {rep.attainment}%
                </span>
              </div>
              <p className="mt-0.5 ui-micro text-subtle-foreground">
                {rep.deals} deals · {rep.winRate}% win rate
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

const dealColumns: Column<Deal>[] = [
  {
    key: "name",
    header: "Deal",
    sortable: true,
    sortValue: (deal) => deal.name,
    render: (deal) => (
      <div className="min-w-0 sm:min-w-36">
        <p className="font-medium text-foreground">{deal.name}</p>
        <p className="text-xs text-subtle-foreground">{deal.company}</p>
      </div>
    ),
  },
  {
    key: "stage",
    header: "Stage",
    render: (deal) => <Badge variant={stageVariant[deal.stage]}>{deal.stage}</Badge>,
  },
  {
    key: "value",
    header: "Value",
    sortable: true,
    sortValue: (deal) => deal.value,
    render: (deal) => <span className="font-medium">{deal.valueLabel}</span>,
  },
  {
    key: "owner",
    header: "Owner",
    className: "hidden xl:table-cell",
    render: (deal) => (
      <div className="flex items-center gap-2 whitespace-nowrap">
        <Avatar name={deal.owner} size="sm" />
        <span>{deal.owner}</span>
      </div>
    ),
  },
  {
    key: "closeDate",
    header: "Close date",
    className: "hidden xl:table-cell",
    render: (deal) => <span className="whitespace-nowrap text-muted-foreground">{deal.closeDate}</span>,
  },
  {
    key: "probability",
    header: "Probability",
    className: "hidden md:table-cell",
    sortable: true,
    sortValue: (deal) => deal.probability,
    render: (deal) => (
      <div className="flex min-w-24 items-center gap-2">
        <Progress
          value={deal.probability}
          size="sm"
          color={deal.probability >= 70 ? "success" : deal.probability >= 40 ? "warning" : "danger"}
        />
        <span className="w-9 text-end text-xs tabular-nums text-subtle-foreground">{deal.probability}%</span>
      </div>
    ),
  },
];

function DealsCard() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Recent deals</CardTitle>
          <p className="mt-0.5 text-xs text-subtle-foreground">Active opportunities</p>
        </div>
        <Badge variant="neutral">{deals.length} deals</Badge>
      </CardHeader>
      <CardContent>
        <DataTable columns={dealColumns} rows={deals} rowKey={(deal) => deal.id} pageSize={7} />
      </CardContent>
    </Card>
  );
}

function NeedsAttention() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Needs attention</CardTitle>
          <p className="mt-0.5 text-xs text-subtle-foreground">No activity in 14+ days</p>
        </div>
        <Badge variant="warning">{stalledDeals.length}</Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {stalledDeals.map((deal) => (
          <div key={deal.id} className="rounded-lg border border-border p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{deal.company}</p>
                <p className="truncate text-xs text-subtle-foreground">{deal.name}</p>
              </div>
              <Badge variant={deal.daysIdle >= 30 ? "danger" : "warning"}>{deal.daysIdle}d</Badge>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2 text-xs text-subtle-foreground">
              <span className="truncate">{deal.owner}</span>
              <span className="shrink-0 font-medium text-foreground">{deal.value}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

const activityMeta: Record<ActivityType, { icon: LucideIcon; tone: string }> = {
  goal: { icon: Trophy, tone: "bg-success-soft text-success-foreground" },
  budget: { icon: TrendingUp, tone: "bg-primary-soft text-primary-text" },
  email: { icon: Mail, tone: "bg-info-soft text-info-foreground" },
  lead: { icon: UserPlus, tone: "bg-secondary-soft text-secondary-foreground" },
  pause: { icon: PauseCircle, tone: "bg-danger-soft text-danger-foreground" },
};

function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Recent activity</CardTitle>
          <p className="mt-0.5 text-xs text-subtle-foreground">Latest sales events</p>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {activities.map((activity) => {
          const meta = activityMeta[activity.type];
          const Icon = meta.icon;
          return (
            <div key={activity.id} className="flex items-start gap-3">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full",
                  meta.tone
                )}
              >
                <Icon className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">{activity.title}</p>
                <p className="truncate text-xs text-subtle-foreground">{activity.detail}</p>
              </div>
              <span className="shrink-0 ui-micro text-subtle-foreground">{activity.time}</span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

export default function SalesPage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [range, setRange] = useState<RevenueRange>("month");

  function exportDeals() {
    const header = ["Deal", "Company", "Stage", "Value", "Owner", "Close date"];
    const rows = deals.map((deal) => [
      deal.name,
      deal.company,
      deal.stage,
      deal.valueLabel,
      deal.owner,
      deal.closeDate,
    ]);
    const csv = [header, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "sales-deals.csv";
    anchor.click();
    URL.revokeObjectURL(url);
    toast("Deals exported");
  }

  return (
    <div>
      <PageHeader title={t("nav.sales")} description="Revenue, pipeline, and team performance">
        <Button variant="outline" size="sm" onClick={exportDeals}>
          <Download className="size-4" /> Export
        </Button>
      </PageHeader>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {salesKpis.map((kpi) => (
          <KpiStatCard
            key={kpi.label}
            label={kpi.label}
            value={kpi.value}
            delta={kpi.delta}
            deltaSuffix="vs last month"
            trend={kpi.trend}
            spark={kpi.spark}
          />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <ChartCard
            title="Revenue & target"
            subtitle="Booked revenue vs target"
            headerClassName="flex-wrap items-start gap-3"
            action={
              <Tabs value={range} onValueChange={(value) => setRange(value as RevenueRange)}>
                <TabsList className="h-8">
                  {rangeOptions.map((option) => (
                    <TabsTrigger key={option.value} value={option.value} className="px-2.5 text-xs">
                      {option.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            }
          >
            <RevenueTargetChart data={revenueSeries[range]} />
          </ChartCard>
        </div>
        <QuotaCard />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <PipelineCard />
        <div className="lg:col-span-2">
          <LeaderboardCard />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <DealsCard />
        </div>
        <div className="flex flex-col gap-4">
          <NeedsAttention />
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}
