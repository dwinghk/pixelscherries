import { Fragment, useEffect, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ChevronDown, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useLocale } from "@/contexts/LocaleContext";
import { useInboxActions, useInboxState } from "./store";
import { getAssignee, getClient, getConversation, getMessages } from "./selectors";
import { formatDayHeading, isSameShopDay, isYesterday, shopDayKey } from "./format";
import { MessageBubble } from "./MessageBubble";
import { Composer } from "./Composer";
import type { Message } from "./types";

interface MessageGroup {
  key: string;
  label: string;
  messages: Message[];
}

export function Thread({
  conversationId,
  onOpenClient,
}: {
  conversationId: string;
  onOpenClient?: () => void;
}) {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const state = useInboxState();
  const actions = useInboxActions();
  const endRef = useRef<HTMLDivElement>(null);

  const conversation = getConversation(state, conversationId);
  const client = conversation ? getClient(state, conversation.clientId) : null;
  const messages = useMemo(() => getMessages(state, conversationId), [state, conversationId]);

  useEffect(() => {
    actions.markRead(conversationId);
  }, [actions, conversationId]);

  useEffect(() => {
    endRef.current?.scrollIntoView?.({ block: "end" });
  }, [conversationId, messages.length]);

  if (!conversation || !client) return null;

  const assignee = getAssignee(state, conversation.assigneeId);
  const assigneeName = assignee?.name ?? t("inbox.thread.unassignedOption");

  const now = new Date();
  const groups: MessageGroup[] = [];
  for (const message of messages) {
    const key = shopDayKey(message.createdAt);
    let group = groups[groups.length - 1];
    if (!group || group.key !== key) {
      const label = isSameShopDay(message.createdAt, now)
        ? t("inbox.thread.today")
        : isYesterday(message.createdAt, now)
          ? t("inbox.thread.yesterday")
          : formatDayHeading(message.createdAt, locale);
      group = { key, label, messages: [] };
      groups.push(group);
    }
    group.messages.push(message);
  }

  return (
    <section
      data-testid="thread"
      aria-label={t("inbox.thread.ariaLabel")}
      className="flex min-h-0 min-w-0 flex-1 flex-col bg-surface"
    >
      <header className="flex flex-wrap items-start justify-between gap-3 border-b border-border px-4 py-3">
        <div className="flex min-w-0 items-start gap-2">
          <Link
            to="/inbox"
            aria-label={t("inbox.thread.back")}
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-surface-muted hover:text-foreground md:hidden"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Link>
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-foreground">{client.name}</h2>
            <p className="truncate text-xs text-subtle-foreground">{client.phone}</p>
            {client.tags.length > 0 && (
              <div className="mt-1 flex flex-wrap gap-1">
                {client.tags.map((tag) => (
                  <Badge key={tag} variant="neutral">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="max-w-full gap-1.5">
                <span className="text-subtle-foreground">{t("inbox.thread.assignLabel")}</span>
                <span className="truncate">{assigneeName}</span>
                <ChevronDown className="size-3.5 shrink-0" aria-hidden="true" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {state.teamMembers.map((member) => (
                <DropdownMenuItem
                  key={member.id}
                  aria-label={t("inbox.thread.assignTo", { name: member.name })}
                  onSelect={() => actions.assignConversation(conversationId, member.id)}
                >
                  {member.name}
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem
                aria-label={t("inbox.thread.unassignedOption")}
                onSelect={() => actions.assignConversation(conversationId, null)}
              >
                {t("inbox.thread.unassignedOption")}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          {onOpenClient && (
            <IconButton
              aria-label={t("inbox.thread.clientDetails")}
              onClick={onOpenClient}
              className="xl:hidden"
            >
              <Info className="size-4" aria-hidden="true" />
            </IconButton>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col gap-3">
          {groups.map((group) => (
            <Fragment key={group.key}>
              <div data-testid="day-separator" className="my-2 flex items-center justify-center">
                <span className="rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs text-muted-foreground">
                  {group.label}
                </span>
              </div>
              {group.messages.map((message) => (
                <MessageBubble key={message.id} message={message} />
              ))}
            </Fragment>
          ))}
        </div>
        <div ref={endRef} />
      </div>

      <Composer conversationId={conversationId} />
    </section>
  );
}
