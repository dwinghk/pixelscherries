import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/PageHeader";
import { KpiStatCard } from "@/components/ui/kpi-stat-card";
import { ChartCard } from "@/components/ui/chart-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { DataTable, type Column } from "@/components/ui/data-table";
import { ProjectAnalysisChart } from "./charts";
import {
  dailyTasks,
  kpis,
  mainTasks,
  projectsSummary,
  teamMembers,
  transactions,
  type MainTask,
  type ProjectSummary,
} from "./data";

const taskStatusVariant: Record<MainTask["status"], "success" | "brand" | "warning"> = {
  Completed: "success",
  "In progress": "brand",
  Pending: "warning",
};

function MainTasks() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Main Tasks</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {mainTasks.map((task) => (
          <div key={task.id} className="flex items-center justify-between gap-3 rounded-lg border border-border p-3">
            <div className="flex min-w-0 flex-col gap-2">
              <span className="truncate text-sm font-medium text-foreground">{task.title}</span>
              <AvatarGroup names={task.assignees} size="sm" />
            </div>
            <Badge variant={taskStatusVariant[task.status]}>{task.status}</Badge>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function DailyTasks() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Daily Tasks</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {dailyTasks.map((task) => (
          <div key={task.id} className="flex flex-col gap-2">
            <span className="text-sm font-medium text-foreground">{task.title}</span>
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {task.stack.map((s) => (
                  <Badge key={s} variant="neutral">{s}</Badge>
                ))}
              </div>
              <AvatarGroup names={task.assignees} size="sm" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function TeamMembers() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Members</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {teamMembers.map((m) => (
          <div key={m.id} className="flex items-center gap-3">
            <Avatar name={m.name} />
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="truncate text-sm font-medium text-foreground">{m.name}</span>
                <span className="text-xs text-subtle-foreground">{m.progress}%</span>
              </div>
              <p className="truncate text-xs text-subtle-foreground">{m.role}</p>
              <Progress value={m.progress} size="sm" className="mt-1.5" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {transactions.map((tx) => (
          <div key={tx.id} className="flex items-center gap-3">
            <Avatar name={tx.name} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{tx.name}</p>
              <p className="truncate text-xs text-subtle-foreground">{tx.date}</p>
            </div>
            <span className="text-sm font-semibold text-foreground">{tx.amount}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

const statusVariant: Record<ProjectSummary["status"], "success" | "brand" | "warning"> = {
  Completed: "success",
  "In Progress": "brand",
  Pending: "warning",
};

const columns: Column<ProjectSummary>[] = [
  { key: "no", header: "S.No", className: "hidden xl:table-cell" },
  { key: "title", header: "Title", sortable: true, sortValue: (r) => r.title },
  { key: "assignees", header: "Assigned To", render: (r) => <AvatarGroup names={r.assignees} size="sm" />, className: "hidden lg:table-cell" },
  { key: "tasks", header: "Tasks", className: "hidden md:table-cell" },
  {
    key: "progress",
    header: "Progress",
    sortable: true,
    sortValue: (r) => r.progress,
    render: (r) => (
      <div className="flex min-w-0 items-center gap-2 sm:min-w-32">
        <Progress value={r.progress} size="sm" className="w-12 sm:w-full" />
        <span className="hidden w-9 text-end text-xs text-subtle-foreground sm:block">{r.progress}%</span>
      </div>
    ),
  },
  { key: "status", header: "Status", render: (r) => <Badge variant={statusVariant[r.status]}>{r.status}</Badge> },
  { key: "dueDate", header: "Due Date", className: "hidden xl:table-cell" },
];

export default function ProjectsPage() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader title={t("dashboards.projects")} description="Overview of project progress" />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {kpis.map((k) => (
          <KpiStatCard key={k.label} label={k.label} value={k.value} delta={k.delta} trend={k.trend} />
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ChartCard title="Project Analysis" subtitle="Completed vs pending per week">
            <ProjectAnalysisChart />
          </ChartCard>
        </div>
        <TeamMembers />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <MainTasks />
        <DailyTasks />
        <RecentTransactions />
      </div>

      <div className="mt-4">
        <Card>
          <CardHeader>
            <CardTitle>Projects Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <DataTable columns={columns} rows={projectsSummary} rowKey={(r) => r.id} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}