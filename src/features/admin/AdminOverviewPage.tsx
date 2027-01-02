import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { KpiStatCard } from "@/components/ui/kpi-stat-card";
import { TBody, THead, TRow, Table, Td, Th } from "@/components/ui/table";
import { useLocale } from "@/contexts/LocaleContext";
import { formatDateTime } from "@/lib/format";
import { getAdminOverview, listAdminBusinesses } from "./api";
import { AdminErrorState, AdminLoadingState, AdminStatusBadge } from "./AdminComponents";
import { useAdminQuery } from "./useAdminQuery";

export default function AdminOverviewPage() {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const { data, loading, error, reload } = useAdminQuery(async (apiFetch) => {
    const [counts, recent, suspended] = await Promise.all([
      getAdminOverview(apiFetch),
      listAdminBusinesses(apiFetch, { page: 1, perPage: 5 }),
      listAdminBusinesses(apiFetch, { page: 1, perPage: 5, status: "suspended" }),
    ]);
    return { counts, recent, suspended };
  }, []);

  return (
    <div data-testid="admin-overview-page">
      <PageHeader
        title={t("admin.overview.title")}
        description={t("admin.overview.description")}
      />
      {error ? (
        <AdminErrorState onRetry={reload} />
      ) : loading && !data ? (
        <AdminLoadingState />
      ) : data ? (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <KpiStatCard label={t("admin.overview.kpis.activeBusinesses")} value={String(data.counts.activeBusinesses)} />
            <KpiStatCard label={t("admin.overview.kpis.suspendedBusinesses")} value={String(data.counts.suspendedBusinesses)} />
            <KpiStatCard label={t("admin.overview.kpis.clients")} value={String(data.counts.clients)} />
            <KpiStatCard label={t("admin.overview.kpis.staff")} value={String(data.counts.staff)} />
          </div>
          <p className="mt-3 text-xs text-subtle-foreground">{t("admin.overview.metricNote")}</p>
          <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <Card>
              <CardHeader>
                <CardTitle>{t("admin.overview.recent.title")}</CardTitle>
                <Link to="/admin/businesses" className="text-sm font-medium text-primary-text hover:underline">
                  {t("admin.overview.recent.viewAll")}
                </Link>
              </CardHeader>
              <CardContent className="p-0">
                {data.recent.items.length === 0 ? (
                  <EmptyState title={t("admin.overview.recent.empty")} />
                ) : (
                  <Table>
                    <THead>
                      <TRow>
                        <Th>{t("admin.overview.recent.name")}</Th>
                        <Th>{t("admin.overview.recent.status")}</Th>
                        <Th>{t("admin.overview.recent.created")}</Th>
                      </TRow>
                    </THead>
                    <TBody>
                      {data.recent.items.map((business) => (
                        <TRow key={business.id}>
                          <Td>
                            <Link
                              to={`/admin/businesses/${business.id}`}
                              className="font-medium text-primary-text hover:underline"
                            >
                              {business.name}
                            </Link>
                          </Td>
                          <Td><AdminStatusBadge status={business.status} /></Td>
                          <Td>{formatDateTime(business.createdAt, locale)}</Td>
                        </TRow>
                      ))}
                    </TBody>
                  </Table>
                )}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("admin.overview.attention.title")}</CardTitle>
              </CardHeader>
              <CardContent>
                {data.suspended.items.length === 0 ? (
                  <p className="text-sm text-muted-foreground">{t("admin.overview.attention.empty")}</p>
                ) : (
                  <ul className="flex flex-col gap-2">
                    {data.suspended.items.map((business) => (
                      <li key={business.id} className="flex items-center justify-between gap-2">
                        <Link
                          to={`/admin/businesses/${business.id}`}
                          className="truncate text-sm font-medium text-primary-text hover:underline"
                        >
                          {business.name}
                        </Link>
                        <AdminStatusBadge status={business.status} />
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        </>
      ) : null}
    </div>
  );
}
