import { useState, type FormEvent, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useLocale } from "@/contexts/LocaleContext";
import { useAuth } from "@/features/auth/AuthContext";
import { formatDateTime } from "@/lib/format";
import { useInboxActions, useInboxState } from "./store";
import {
  getClient,
  getClientBookings,
  getClientNotes,
  getNextAppointment,
} from "./selectors";
import { formatShortDate } from "./format";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 py-3">
      <dt className="text-subtle-foreground">{label}</dt>
      <dd className="text-end font-medium text-foreground">{children}</dd>
    </div>
  );
}

export function ClientPanel({ clientId }: { clientId: string }) {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const { user } = useAuth();
  const state = useInboxState();
  const actions = useInboxActions();
  const [noteText, setNoteText] = useState("");

  const client = getClient(state, clientId);
  if (!client || !user) return null;

  const now = new Date();
  const nextAppointment = getNextAppointment(state, clientId, now);
  const bookings = getClientBookings(state, clientId);
  const notes = getClientNotes(state, clientId);

  const submitNote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = noteText.trim();
    if (!trimmed) return;
    actions.addNote(clientId, trimmed, user.name);
    setNoteText("");
  };

  return (
    <div data-testid="client-panel" className="flex min-h-0 flex-col">
      <div className="border-b border-border px-4 pb-1 pt-4">
        <h2 className="truncate text-base font-semibold text-foreground">{client.name}</h2>
        <dl className="mt-1 text-xs">
          <div className="flex items-center justify-between gap-3 py-1.5">
            <dt className="text-subtle-foreground">{t("inbox.clientPanel.overview.phone")}</dt>
            <dd className="truncate font-medium text-foreground">{client.phone}</dd>
          </div>
          <div className="flex items-start justify-between gap-3 py-1.5">
            <dt className="pt-0.5 text-subtle-foreground">{t("inbox.clientPanel.overview.tags")}</dt>
            <dd className="flex flex-wrap justify-end gap-1">
              {client.tags.length > 0 ? (
                client.tags.map((tag) => (
                  <Badge key={tag} variant="neutral">
                    {tag}
                  </Badge>
                ))
              ) : (
                <span className="text-subtle-foreground">
                  {t("inbox.clientPanel.overview.noTags")}
                </span>
              )}
            </dd>
          </div>
        </dl>
      </div>

      <Tabs defaultValue="overview" className="flex min-h-0 flex-1 flex-col">
        <div className="border-b border-border px-4 py-2">
          <TabsList className="w-full">
            <TabsTrigger value="overview" className="flex-1">
              {t("inbox.clientPanel.tabs.overview")}
            </TabsTrigger>
            <TabsTrigger value="bookings" className="flex-1">
              {t("inbox.clientPanel.tabs.bookings")}
            </TabsTrigger>
            <TabsTrigger value="notes" className="flex-1">
              {t("inbox.clientPanel.tabs.notes")}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview" className="m-0 min-h-0 flex-1 overflow-y-auto px-4 py-2">
          <dl className="divide-y divide-border text-xs">
            <Field label={t("inbox.clientPanel.overview.nextAppointment")}>
              {nextAppointment
                ? formatDateTime(nextAppointment.startsAt, locale)
                : t("inbox.clientPanel.overview.noNextAppointment")}
            </Field>
            <Field label={t("inbox.clientPanel.overview.visits")}>
              {client.visitCount}
            </Field>
            <Field label={t("inbox.clientPanel.overview.lastVisit")}>
              {client.lastVisitAt
                ? formatShortDate(client.lastVisitAt, locale)
                : t("inbox.clientPanel.overview.neverVisited")}
            </Field>
            <Field label={t("inbox.clientPanel.overview.whatsappOptIn")}>
              {client.whatsappOptIn
                ? t("inbox.clientPanel.overview.yes")
                : t("inbox.clientPanel.overview.no")}
            </Field>
          </dl>
        </TabsContent>

        <TabsContent value="bookings" className="m-0 min-h-0 flex-1 overflow-y-auto p-4">
          {bookings.length === 0 ? (
            <EmptyState
              title={t("inbox.clientPanel.bookings.emptyTitle")}
              description={t("inbox.clientPanel.bookings.emptyBody")}
            />
          ) : (
            <ul className="space-y-3">
              {bookings.map((booking) => (
                <li key={booking.id} className="rounded-lg border border-border p-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-foreground">
                        {t("inbox.clientPanel.bookings.line", {
                          service: booking.serviceName,
                          staff: booking.staffName,
                        })}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {formatDateTime(booking.startsAt, locale)}
                      </p>
                    </div>
                    <Badge variant={booking.status === "confirmed" ? "success" : "neutral"}>
                      {t(`inbox.clientPanel.bookings.status.${booking.status}`)}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="notes" className="m-0 min-h-0 flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            <h3 className="ui-micro font-semibold uppercase tracking-wider text-subtle-foreground">
              {t("inbox.clientPanel.notes.title")}
            </h3>
            {notes.length === 0 ? (
              <EmptyState
                title={t("inbox.clientPanel.notes.emptyTitle")}
                description={t("inbox.clientPanel.notes.emptyBody")}
              />
            ) : (
              <ul className="space-y-3">
                {notes.map((note) => (
                  <li
                    key={note.id}
                    className="rounded-lg border border-border bg-surface-subtle p-3"
                  >
                    <p className="whitespace-pre-wrap break-words text-sm text-foreground">
                      {note.body}
                    </p>
                    <p className="mt-1.5 text-[11px] text-subtle-foreground">
                      <span>{note.authorName}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{formatDateTime(note.createdAt, locale)}</span>
                    </p>
                  </li>
                ))}
              </ul>
            )}
            <form onSubmit={submitNote} className="space-y-2">
              <Textarea
                value={noteText}
                onChange={(event) => setNoteText(event.target.value)}
                aria-label={t("inbox.clientPanel.notes.label")}
                placeholder={t("inbox.clientPanel.notes.placeholder")}
                rows={3}
                className="min-h-20"
              />
              <p className="text-[11px] text-subtle-foreground">
                {t("inbox.clientPanel.notes.helper")}
              </p>
              <Button type="submit" size="sm" disabled={noteText.trim().length === 0}>
                {t("inbox.clientPanel.notes.save")}
              </Button>
            </form>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
