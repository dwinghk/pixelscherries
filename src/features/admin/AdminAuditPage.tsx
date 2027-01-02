import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { Pagination } from "@/components/ui/pagination";
import { TBody, THead, TRow, Table, Td, Th } from "@/components/ui/table";
import { useLocale } from "@/contexts/LocaleContext";
import { formatDateTimeWithYear } from "@/lib/format";
import { listAdminAuditLogs } from "./api";
import { AdminErrorState, AdminLoadingState } from "./AdminComponents";
import type { AdminAuditEntry } from "./types";
import { useAdminQuery } from "./useAdminQuery";

const ACTIONS = [
  "business.created",
  "business.plan_changed",
  "business.status_changed",
  "business.updated",
  "business.deleted",
];
const PER_PAGE = 20;
const DAY_MS = 24 * 60 * 60 * 1000;

export function hongKongDayStart(date: string): string {
  return new Date(`${date}T00:00:00+08:00`).toISOString();
}

export function hongKongDayEnd(date: string): string {
  return new Date(new Date(`${date}T00:00:00+08:00`).getTime() + DAY_MS - 1).toISOString();
}

function metadataText(metadata: Record<string, unknown>, key: string): string | null {
  const value = metadata[key];
  return typeof value === "string" ? value : null;
}

const selectClass =
  "h-10 w-full rounded-lg border border-border-strong bg-surface px-3 text-start text-sm text-foreground focus:outline-2 focus:outline-offset-1 focus:outline-focus";

export default function AdminAuditPage() {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const [actorInput, setActorInput] = useState("");
  const [actionInput, setActionInput] = useState("");
  const [fromInput, setFromInput] = useState("");
  const [toInput, setToInput] = useState("");
  const [filters, setFilters] = useState({ actor: "", action: "", from: "", to: "" });
  const [page, setPage] = useState(1);
  const [filterError, setFilterError] = useState<string | null>(null);
  const [selected, setSelected] = useState<AdminAuditEntry | null>(null);
  const { data, loading, error, reload } = useAdminQuery(
    (apiFetch) =>
      listAdminAuditLogs(apiFetch, {
        actor: filters.actor,
        action: filters.action,
        from: filters.from,
        to: filters.to,
        page,
        perPage: PER_PAGE,
      }),
    [filters, page]
  );

  const actionOptions = useMemo(
    () => ACTIONS.map((action) => ({
      value: action,
      label: t(`admin.audit.actions.${action}`, { defaultValue: action }),
    })),
    [t]
  );

  function apply() {
    if (fromInput && toInput && fromInput > toInput) {
      setFilterError(t("admin.audit.filters.invalidRange"));
      return;
    }
    setFilterError(null);
    setPage(1);
    setFilters({
      actor: actorInput.trim(),
      action: actionInput,
      from: fromInput ? hongKongDayStart(fromInput) : "",
      to: toInput ? hongKongDayEnd(toInput) : "",
    });
  }

  function reset() {
    setActorInput("");
    setActionInput("");
    setFromInput("");
    setToInput("");
    setFilterError(null);
    setPage(1);
    setFilters({ actor: "", action: "", from: "", to: "" });
  }

  return (
    <div data-testid="admin-audit-page">
      <PageHeader title={t("admin.audit.title")} description={t("admin.audit.description")} />
      <Card>
        <CardContent className="p-0">
          <form
            className="flex flex-wrap items-end gap-3 border-b border-border p-4"
            onSubmit={(event) => {
              event.preventDefault();
              apply();
            }}
          >
            <div className="flex min-w-44 flex-1 flex-col gap-1.5">
              <label htmlFor="audit-actor" className="text-xs font-medium text-muted-foreground">{t("admin.audit.filters.actor")}</label>
              <Input id="audit-actor" placeholder={t("admin.audit.filters.actorPlaceholder")} value={actorInput} onChange={(event) => setActorInput(event.target.value)} />
            </div>
            <div className="flex w-48 flex-col gap-1.5">
              <label htmlFor="audit-action" className="text-xs font-medium text-muted-foreground">{t("admin.audit.filters.action")}</label>
              <select id="audit-action" className={selectClass} value={actionInput} onChange={(event) => setActionInput(event.target.value)}>
                <option value="">{t("admin.audit.filters.allActions")}</option>
                {actionOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
              </select>
            </div>
            <div className="flex w-40 flex-col gap-1.5">
              <label htmlFor="audit-from" className="text-xs font-medium text-muted-foreground">{t("admin.audit.filters.from")}</label>
              <Input id="audit-from" type="date" value={fromInput} onChange={(event) => setFromInput(event.target.value)} />
            </div>
            <div className="flex w-40 flex-col gap-1.5">
              <label htmlFor="audit-to" className="text-xs font-medium text-muted-foreground">{t("admin.audit.filters.to")}</label>
              <Input id="audit-to" type="date" value={toInput} onChange={(event) => setToInput(event.target.value)} />
            </div>
            <div className="flex gap-2">
              <Button type="submit">{t("admin.audit.filters.apply")}</Button>
              <Button type="button" variant="outline" onClick={reset}>{t("admin.audit.filters.reset")}</Button>
            </div>
          </form>
          {filterError && <Alert variant="danger" role="alert" className="m-4">{filterError}</Alert>}
          {error ? (
            <div className="p-4"><AdminErrorState onRetry={reload} /></div>
          ) : loading && !data ? (
            <AdminLoadingState />
          ) : data && data.items.length === 0 ? (
            <EmptyState title={t("admin.audit.empty")} />
          ) : data ? (
            <>
              <Table>
                <THead>
                  <TRow>
                    <Th>{t("admin.audit.columns.time")}</Th>
                    <Th>{t("admin.audit.columns.actor")}</Th>
                    <Th>{t("admin.audit.columns.action")}</Th>
                    <Th>{t("admin.audit.columns.entity")}</Th>
                    <Th>{t("admin.audit.columns.business")}</Th>
                    <Th>{t("admin.audit.columns.details")}</Th>
                  </TRow>
                </THead>
                <TBody>
                  {data.items.map((entry) => {
                    const actor = entry.actorEmail ?? entry.actorName;
                    const business = entry.businessName ?? metadataText(entry.metadata, "business_name") ??
                      (entry.action === "business.deleted" ? t("admin.audit.deletedBusiness") : "—");
                    return (
                      <TRow key={entry.id}>
                        <Td>{formatDateTimeWithYear(entry.createdAt, locale)}</Td>
                        <Td>{actor ?? t("admin.audit.unknownActor")}</Td>
                        <Td>{t(`admin.audit.actions.${entry.action}`, { defaultValue: entry.action })}</Td>
                        <Td>{entry.entityType}</Td>
                        <Td>{business}</Td>
                        <Td>
                          <Button type="button" variant="ghost" size="sm" onClick={() => setSelected(entry)}>
                            {t("admin.audit.details")}
                          </Button>
                        </Td>
                      </TRow>
                    );
                  })}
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
      <Dialog open={selected !== null} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent>
          <DialogTitle className="text-base font-semibold text-foreground">{t("admin.audit.metadataTitle")}</DialogTitle>
          <pre className="mt-4 whitespace-pre-wrap break-words rounded-lg bg-surface-subtle p-3 text-xs text-foreground">
            {selected ? JSON.stringify(selected.metadata, null, 2) : ""}
          </pre>
        </DialogContent>
      </Dialog>
    </div>
  );
}
