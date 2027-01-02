import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KpiStatCard } from "@/components/ui/kpi-stat-card";
import { useLocale } from "@/contexts/LocaleContext";
import { formatDateTime } from "@/lib/format";
import { getAdminBusiness } from "./api";
import { AdminErrorState, AdminLoadingState, AdminStatusBadge } from "./AdminComponents";
import { useAdminQuery } from "./useAdminQuery";

export default function AdminBusinessDetailPage() {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const { businessId = "" } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = useAdminQuery(
    (apiFetch) => getAdminBusiness(apiFetch, businessId),
    [businessId]
  );
  const back = (
    <Button type="button" variant="ghost" size="sm" onClick={() => navigate("/admin/businesses")}>
      <ArrowLeft className="size-4 rtl:rotate-180" />
      {t("admin.detail.back")}
    </Button>
  );

  if (error?.code === "not_found") {
    return (
      <div data-testid="admin-business-detail-page">
        <PageHeader title={t("admin.detail.notFound")}>{back}</PageHeader>
      </div>
    );
  }

  return (
    <div data-testid="admin-business-detail-page">
      <PageHeader title={data?.name ?? t("admin.detail.loadError")}>{back}</PageHeader>
      {error ? (
        <AdminErrorState onRetry={reload} />
      ) : loading && !data ? (
        <AdminLoadingState />
      ) : data ? (
        <>
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
            <Card>
              <CardHeader><CardTitle>{t("admin.detail.profile")}</CardTitle></CardHeader>
              <CardContent>
                <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                  <div><dt className="text-subtle-foreground">{t("admin.detail.status")}</dt><dd className="mt-1"><AdminStatusBadge status={data.status} /></dd></div>
                  <div><dt className="text-subtle-foreground">{t("admin.detail.plan")}</dt><dd className="mt-1 text-foreground">{data.plan}</dd></div>
                  <div><dt className="text-subtle-foreground">{t("admin.detail.timezone")}</dt><dd className="mt-1 text-foreground">{data.timezone}</dd></div>
                  <div><dt className="text-subtle-foreground">{t("admin.detail.currency")}</dt><dd className="mt-1 text-foreground">{data.currency}</dd></div>
                  <div><dt className="text-subtle-foreground">{t("admin.detail.phone")}</dt><dd className="mt-1 text-foreground">{data.phone ?? t("admin.common.notSet")}</dd></div>
                  <div><dt className="text-subtle-foreground">{t("admin.detail.whatsapp")}</dt><dd className="mt-1 text-foreground">{data.whatsapp ?? t("admin.common.notSet")}</dd></div>
                  <div><dt className="text-subtle-foreground">{t("admin.detail.created")}</dt><dd className="mt-1 text-foreground">{formatDateTime(data.createdAt, locale)}</dd></div>
                  <div><dt className="text-subtle-foreground">{t("admin.detail.updated")}</dt><dd className="mt-1 text-foreground">{formatDateTime(data.updatedAt, locale)}</dd></div>
                </dl>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>{t("admin.detail.owner")}</CardTitle></CardHeader>
              <CardContent>
                {data.owner ? (
                  <div className="text-sm">
                    <p className="font-medium text-foreground">{data.owner.name}</p>
                    <p className="mt-1 text-muted-foreground">{data.owner.email}</p>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">{t("admin.detail.ownerEmpty")}</p>
                )}
              </CardContent>
            </Card>
          </div>
          <h2 className="mb-3 mt-6 text-base font-semibold text-foreground">{t("admin.detail.usage")}</h2>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <KpiStatCard label={t("admin.detail.usageStaff")} value={String(data.usage.staff)} />
            <KpiStatCard label={t("admin.detail.usageServices")} value={String(data.usage.services)} />
            <KpiStatCard label={t("admin.detail.usageClients")} value={String(data.usage.clients)} />
            <KpiStatCard label={t("admin.detail.usageUsers")} value={String(data.usage.users)} />
          </div>
        </>
      ) : null}
    </div>
  );
}
