import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import { TBody, THead, TRow, Table, Td, Th } from "@/components/ui/table";
import { useToast } from "@/components/ui/toast-provider";
import { useLocale } from "@/contexts/LocaleContext";
import { formatDateTime } from "@/lib/format";
import { listAdminBusinesses } from "./api";
import { AdminErrorState, AdminLoadingState, AdminStatusBadge } from "./AdminComponents";
import { NewBusinessDialog } from "./NewBusinessDialog";
import type { BusinessStatus } from "./types";
import { useAdminQuery } from "./useAdminQuery";

type StatusFilter = "" | BusinessStatus;

export default function AdminBusinessesPage() {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchInput, setSearchInput] = useState("");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("");
  const [page, setPage] = useState(1);
  const [creating, setCreating] = useState(false);
  const { data, loading, error, reload } = useAdminQuery(
    (apiFetch) => listAdminBusinesses(apiFetch, { query, status, page, perPage: 20 }),
    [query, status, page]
  );

  function chooseStatus(next: StatusFilter) {
    setStatus(next);
    setPage(1);
  }

  return (
    <div data-testid="admin-businesses-page">
      <PageHeader title={t("admin.businesses.title")} description={t("admin.businesses.description")}>
        <Button type="button" onClick={() => setCreating(true)}>
          {t("admin.businesses.newBusiness")}
        </Button>
      </PageHeader>
      <Card>
        <CardContent className="p-0">
          <div className="flex flex-wrap items-center gap-2 border-b border-border p-4">
            <form
              className="flex min-w-0 flex-1 flex-wrap gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                setQuery(searchInput.trim());
                setPage(1);
              }}
            >
              <Input
                className="min-w-48 flex-1"
                placeholder={t("admin.businesses.searchPlaceholder")}
                aria-label={t("admin.businesses.searchPlaceholder")}
                value={searchInput}
                onChange={(event) => setSearchInput(event.target.value)}
              />
              <Button type="submit" variant="outline">{t("admin.businesses.search")}</Button>
            </form>
            <div className="flex items-center gap-1">
              {(["", "active", "suspended"] as const).map((value) => (
                <Button
                  key={value || "all"}
                  type="button"
                  size="sm"
                  variant={status === value ? "primary" : "ghost"}
                  aria-pressed={status === value}
                  onClick={() => chooseStatus(value)}
                >
                  {t(value ? `admin.businesses.filters.${value}` : "admin.businesses.filters.all")}
                </Button>
              ))}
            </div>
          </div>
          {error ? (
            <div className="p-4"><AdminErrorState onRetry={reload} /></div>
          ) : loading && !data ? (
            <AdminLoadingState />
          ) : data && data.items.length === 0 ? (
            <EmptyState title={t("admin.businesses.empty")} />
          ) : data ? (
            <>
              <Table>
                <THead>
                  <TRow>
                    <Th>{t("admin.businesses.columns.name")}</Th>
                    <Th>{t("admin.businesses.columns.phone")}</Th>
                    <Th>{t("admin.businesses.columns.whatsapp")}</Th>
                    <Th>{t("admin.businesses.columns.plan")}</Th>
                    <Th>{t("admin.businesses.columns.status")}</Th>
                    <Th>{t("admin.businesses.columns.staff")}</Th>
                    <Th>{t("admin.businesses.columns.created")}</Th>
                  </TRow>
                </THead>
                <TBody>
                  {data.items.map((business) => (
                    <TRow key={business.id}>
                      <Td>
                        <Link
                          to={`/admin/businesses/${business.id}`}
                          className="font-medium text-primary-text hover:underline"
                        >
                          {business.name}
                        </Link>
                        {business.ownerName && (
                          <p className="mt-0.5 text-xs text-subtle-foreground">{business.ownerName}</p>
                        )}
                      </Td>
                      <Td>{business.phone ?? t("admin.common.notSet")}</Td>
                      <Td>{business.whatsapp ?? t("admin.common.notSet")}</Td>
                      <Td>{business.plan}</Td>
                      <Td><AdminStatusBadge status={business.status} /></Td>
                      <Td>{business.staffCount}</Td>
                      <Td>{formatDateTime(business.createdAt, locale)}</Td>
                    </TRow>
                  ))}
                </TBody>
              </Table>
              {data.total > data.perPage && (
                <div className="flex justify-end border-t border-border p-3">
                  <Pagination page={data.page} pageSize={data.perPage} total={data.total} onPageChange={setPage} />
                </div>
              )}
            </>
          ) : null}
        </CardContent>
      </Card>
      <NewBusinessDialog
        open={creating}
        onOpenChange={setCreating}
        onCreated={(business) => {
          toast(t("admin.create.success"));
          navigate(`/admin/businesses/${business.id}`);
        }}
      />
    </div>
  );
}
