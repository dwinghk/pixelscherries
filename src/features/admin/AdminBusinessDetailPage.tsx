import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Input } from "@/components/ui/input";
import { KpiStatCard } from "@/components/ui/kpi-stat-card";
import { useToast } from "@/components/ui/toast-provider";
import { useAuth } from "@/features/auth/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { formatDateTimeWithYear } from "@/lib/format";
import { getAdminBusiness, updateAdminBusiness } from "./api";
import { AdminErrorState, AdminLoadingState, AdminStatusBadge } from "./AdminComponents";
import { DeleteBusinessDialog } from "./DeleteBusinessDialog";
import type { UpdateBusinessInput } from "./types";
import { useAdminQuery } from "./useAdminQuery";

export default function AdminBusinessDetailPage() {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const { apiFetch } = useAuth();
  const { toast } = useToast();
  const { businessId = "" } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = useAdminQuery(
    (apiFetch) => getAdminBusiness(apiFetch, businessId),
    [businessId]
  );
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [plan, setPlan] = useState("");
  const [updating, setUpdating] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [statusAction, setStatusAction] = useState<"suspend" | "reactivate" | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  useEffect(() => {
    if (!data) return;
    setPhone(data.phone ?? "");
    setWhatsapp(data.whatsapp ?? "");
    setPlan(data.plan);
  }, [data]);
  const back = (
    <Button type="button" variant="ghost" size="sm" onClick={() => navigate("/admin/businesses")}>
      <ArrowLeft className="size-4 rtl:rotate-180" />
      {t("admin.detail.back")}
    </Button>
  );

  async function mutate(patch: UpdateBusinessInput, successKey: string) {
    setUpdating(Object.keys(patch).join(","));
    setSaveError(null);
    try {
      await updateAdminBusiness(apiFetch, businessId, patch);
      toast(t(successKey));
      reload();
    } catch {
      setSaveError(t("admin.detailEdit.saveError"));
    } finally {
      setUpdating(null);
    }
  }

  function saveContacts() {
    const trimmedPhone = phone.trim();
    const trimmedWhatsapp = whatsapp.trim();
    if (!/^\+[1-9][0-9]{7,14}$/.test(trimmedPhone) || !/^\+[1-9][0-9]{7,14}$/.test(trimmedWhatsapp)) {
      setSaveError(t("admin.validation.contact"));
      return;
    }
    void mutate({ phone: trimmedPhone, whatsapp: trimmedWhatsapp }, "admin.detailEdit.contactsSaved");
  }

  function savePlan() {
    const trimmedPlan = plan.trim();
    if (!/^[a-z0-9][a-z0-9_-]{0,31}$/.test(trimmedPlan)) {
      setSaveError(t("admin.validation.plan"));
      return;
    }
    void mutate({ plan: trimmedPlan }, "admin.detailEdit.planSaved");
  }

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
      {saveError && <Alert variant="danger" role="alert" className="mb-4">{saveError}</Alert>}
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
                  <div><dt className="text-subtle-foreground">{t("admin.detail.created")}</dt><dd className="mt-1 text-foreground">{formatDateTimeWithYear(data.createdAt, locale)}</dd></div>
                  <div><dt className="text-subtle-foreground">{t("admin.detail.updated")}</dt><dd className="mt-1 text-foreground">{formatDateTimeWithYear(data.updatedAt, locale)}</dd></div>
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
          <div className="mt-6 grid gap-4 xl:grid-cols-2">
            <Card>
              <CardHeader><CardTitle>{t("admin.detailEdit.contacts")}</CardTitle></CardHeader>
              <CardContent className="flex flex-col gap-3">
                <p className="text-xs text-subtle-foreground">{t("admin.detailEdit.contactsHelp")}</p>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="business-detail-phone" className="text-sm font-medium text-muted-foreground">{t("admin.detail.phone")}</label>
                  <Input id="business-detail-phone" inputMode="tel" value={phone} onChange={(event) => setPhone(event.target.value)} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="business-detail-whatsapp" className="text-sm font-medium text-muted-foreground">{t("admin.detail.whatsapp")}</label>
                  <Input id="business-detail-whatsapp" inputMode="tel" value={whatsapp} onChange={(event) => setWhatsapp(event.target.value)} />
                </div>
                <div><Button type="button" variant="outline" disabled={updating !== null} onClick={saveContacts}>{t("admin.detailEdit.saveContacts")}</Button></div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>{t("admin.detailEdit.plan")}</CardTitle></CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="business-detail-plan" className="text-sm font-medium text-muted-foreground">{t("admin.detail.plan")}</label>
                  <Input id="business-detail-plan" value={plan} onChange={(event) => setPlan(event.target.value)} />
                </div>
                <div><Button type="button" variant="outline" disabled={updating !== null} onClick={savePlan}>{t("admin.detailEdit.savePlan")}</Button></div>
                <div className="mt-2 border-t border-border pt-4">
                  {data.status === "active" ? (
                    <Button type="button" variant="danger" disabled={updating !== null} onClick={() => setStatusAction("suspend")}>
                      {t("admin.detailEdit.suspend")}
                    </Button>
                  ) : (
                    <Button type="button" disabled={updating !== null} onClick={() => setStatusAction("reactivate")}>
                      {t("admin.detailEdit.reactivate")}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
          <Card className="mt-4 border-danger/30">
            <CardHeader><CardTitle>{t("admin.detailEdit.deleteTitle")}</CardTitle></CardHeader>
            <CardContent className="flex flex-wrap items-center justify-between gap-3">
              <p className="max-w-2xl text-sm text-muted-foreground">
                {t("admin.detailEdit.deleteDescription")}
              </p>
              <Button type="button" variant="danger" onClick={() => setDeleteOpen(true)}>
                {t("admin.detailEdit.delete")}
              </Button>
            </CardContent>
          </Card>
          <ConfirmDialog
            open={statusAction !== null}
            title={statusAction === "suspend" ? t("admin.detailEdit.suspendConfirm") : t("admin.detailEdit.reactivate")}
            description={statusAction === "suspend" ? t("admin.detailEdit.suspendConfirmBody") : undefined}
            confirmLabel={statusAction === "suspend" ? t("admin.detailEdit.suspendConfirmLabel") : t("admin.detailEdit.reactivate")}
            cancelLabel={t("admin.common.cancel")}
            onCancel={() => setStatusAction(null)}
            onConfirm={() => {
              if (statusAction === "suspend") {
                setStatusAction(null);
                void mutate({ status: "suspended" }, "admin.detailEdit.suspended");
              } else if (statusAction === "reactivate") {
                setStatusAction(null);
                void mutate({ status: "active" }, "admin.detailEdit.reactivated");
              }
            }}
          />
          <DeleteBusinessDialog
            open={deleteOpen}
            onOpenChange={setDeleteOpen}
            businessId={businessId}
            businessName={data.name}
            onDeleted={() => {
              toast(t("admin.detailEdit.deleteSuccess"));
              navigate("/admin/businesses");
            }}
          />
        </>
      ) : null}
    </div>
  );
}
