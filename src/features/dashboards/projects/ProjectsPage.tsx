import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/PageHeader";
import { KpiStatCard } from "@/components/ui/kpi-stat-card";
import { ChartCard } from "@/components/ui/chart-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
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

function AvatarStack({ names }: { names: string[] }) {
  return (
    <div className="flex -space-x-2">
      {names.map((n) => (
        <Avatar key={n} name={n} size="sm" className="ring-2 ring-white dark:ring-sm-900" />
      ))}
    </div>
  );
}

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
          <div key={task.id} className="flex items-center justify-between gap-3 rounded-lg border border-sm-100 p-3 dark:border-sm-800">
            <div className="flex min-w-0 flex-col gap-2">
              <span className="truncate text-sm font-medium text-sm-800 dark:text-sm-200">{task.title}</span>
              <AvatarStack names={task.assignees} />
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
            <span className="text-sm font-medium text-sm-800 dark:text-sm-200">{task.title}</span>
            <div className="flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {task.stack.map((s) => (
                  <Badge key={s} variant="neutral">{s}</Badge>
                ))}
              </div>
              <AvatarStack names={task.assignees} />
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
                <span className="truncate text-sm font-medium text-sm-800 dark:text-sm-200">{m.name}</span>
                <span className="text-xs text-sm-400">{m.progress}%</span>
              </div>
              <p className="truncate text-xs text-sm-400">{m.role}</p>
              <Progress value={m.progress} className="mt-1.5 h-1.5" />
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
              <p className="truncate text-sm font-medium text-sm-800 dark:text-sm-200">{tx.name}</p>
              <p className="truncate text-xs text-sm-400">{tx.date}</p>
            </div>
            <span className="text-sm font-semibold text-sm-900 dark:text-sm-100">{tx.amount}</span>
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
  { key: "no", header: "S.No" },
  { key: "title", header: "Title", sortable: true, sortValue: (r) => r.title },
  { key: "assignees", header: "Assigned To", render: (r) => <AvatarStack names={r.assignees} /> },
  { key: "tasks", header: "Tasks" },
  {
    key: "progress",
    header: "Progress",
    sortable: true,
    sortValue: (r) => r.progress,
    render: (r) => (
      <div className="flex min-w-32 items-center gap-2">
        <Progress value={r.progress} className="h-1.5" />
        <span className="w-9 text-right text-xs text-sm-400">{r.progress}%</span>
      </div>
    ),
  },
  { key: "status", header: "Status", render: (r) => <Badge variant={statusVariant[r.status]}>{r.status}</Badge> },
  { key: "dueDate", header: "Due Date" },
];

export default function ProjectsPage() {
  const { t } = useTranslation();
  return (
    <div>
      <PageHeader title={t("dashboards.projects")} description="Overview of project progress" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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