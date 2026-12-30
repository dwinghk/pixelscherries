import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { KpiStatCard } from "@/components/ui/kpi-stat-card";
import { PageHeader } from "@/components/layout/PageHeader";
import { useLocale } from "@/contexts/LocaleContext";
import { useAuth } from "@/features/auth/AuthContext";
import { formatDateTime, formatLongDate, formatRemaining, formatTime } from "@/lib/format";
import { buildTodaySummary, type ActivityEntry } from "./mock";

function activityText(t: (key: string, options?: Record<string, unknown>) => string, activity: ActivityEntry, locale: string) {
  return t(`today.activity.${activity.kind}`, {
    client: activity.client,
    date: activity.date ? formatDateTime(activity.date, locale) : "",
  });
}

export default function TodayPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { locale } = useLocale();
  const navigate = useNavigate();
  const now = useMemo(() => new Date(), []);
  const summary = useMemo(() => (user ? buildTodaySummary(user, now) : null), [user, now]);

  if (!user || !summary) return null;

  return (
    <div data-testid="today-page">
      <PageHeader title={t("today.title")} description={formatLongDate(now, locale)}>
        <Button variant="outline" onClick={() => navigate("/inbox")}>
          {t("today.openInbox")}
        </Button>
      </PageHeader>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <KpiStatCard label={t("today.kpi.appointmentsToday")} value={String(summary.appointmentCount)} />
        <KpiStatCard label={t("today.kpi.awaitingConfirmation")} value={String(summary.awaitingCount)} />
        <KpiStatCard label={t("today.kpi.unreadInbox")} value={String(summary.unreadInbox)} />
        <KpiStatCard label={t("today.kpi.expiringSoon")} value={String(summary.expiringSoonCount)} />
      </div>

      <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <Card data-testid="today-schedule">
          <CardHeader>
            <CardTitle>{t("today.schedule.title")}</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {summary.appointments.length === 0 ? (
              <EmptyState
                icon={<CalendarDays className="size-8" />}
                title={t("today.schedule.emptyTitle")}
                description={t("today.schedule.emptyBody")}
              />
            ) : (
              <ul className="divide-y divide-border">
                {summary.appointments.map((entry) => (
                  <li key={entry.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                    <span className="w-14 shrink-0 text-sm font-semibold tabular-nums text-foreground">
                      {formatTime(entry.startAt, locale)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{entry.clientName}</p>
                      <p className="truncate text-xs text-subtle-foreground">
                        {t("today.schedule.line", { service: entry.serviceName, staff: entry.staffName })}
                      </p>
                    </div>
                    <Badge variant={entry.status === "confirmed" ? "success" : "neutral"}>
                      {t(`today.status.${entry.status}`)}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => navigate(`/inbox/${entry.conversationId}`)}
                    >
                      {t("today.schedule.openChat")}
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <div className="flex min-w-0 flex-col gap-4">
          <Card data-testid="today-waiting">
            <CardHeader>
              <CardTitle>{t("today.waiting.title")}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {summary.waiting.length === 0 ? (
                <EmptyState
                  title={t("today.waiting.emptyTitle")}
                  description={t("today.waiting.emptyBody")}
                />
              ) : (
                <ul className="divide-y divide-border">
                  {summary.waiting.map((entry) => {
                    const remainingMs = new Date(entry.expiresAt).getTime() - now.getTime();
                    const expiringSoon = remainingMs <= 2 * 60 * 60_000;
                    return (
                      <li key={entry.id} className="flex items-start justify-between gap-3 px-5 py-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">{entry.clientName}</p>
                          <p className="mt-0.5 truncate text-xs text-subtle-foreground">
                            {t("today.waiting.line", {
                              service: entry.serviceName,
                              date: formatDateTime(entry.startAt, locale),
                              staff: entry.staffName,
                            })}
                          </p>
                        </div>
                        <Badge
                          variant={expiringSoon ? "warning" : "neutral"}
                          className="shrink-0 whitespace-nowrap"
                        >
                          {t("today.waiting.expiresIn", {
                            time: formatRemaining(Math.max(0, remainingMs), locale),
                          })}
                        </Badge>
                      </li>
                    );
                  })}
                </ul>
              )}
            </CardContent>
          </Card>

          <Card data-testid="today-activity">
            <CardHeader>
              <CardTitle>{t("today.activity.title")}</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {summary.activities.length === 0 ? (
                <EmptyState title={t("today.activity.empty")} />
              ) : (
                <ul className="divide-y divide-border">
                  {summary.activities.map((activity) => (
                    <li key={activity.id} className="flex gap-3 px-5 py-3">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm text-foreground">
                          {activityText(t, activity, locale)}
                        </p>
                        <p className="mt-0.5 ui-micro text-subtle-foreground">
                          {formatTime(activity.at, locale)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
