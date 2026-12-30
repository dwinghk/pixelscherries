import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/cn";
import { useLocale } from "@/contexts/LocaleContext";
import { formatListTimestamp } from "./format";
import type { ConversationListRow } from "./types";

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
}

export function ConversationListItem({
  row,
  selected,
}: {
  row: ConversationListRow;
  selected: boolean;
}) {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const now = new Date();
  const { client, lastMessage, unreadCount, assignee, conversation } = row;

  return (
    <Link
      to={`/inbox/${conversation.id}`}
      data-testid="conversation-row"
      aria-current={selected ? "page" : undefined}
      className={cn(
        "flex items-start gap-3 border-b border-border px-4 py-3 text-start transition-colors hover:bg-surface-subtle focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus",
        selected && "bg-primary-soft"
      )}
    >
      <Avatar name={client.name} size="md" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              "truncate text-sm text-foreground",
              unreadCount > 0 ? "font-semibold" : "font-medium"
            )}
          >
            {client.name}
          </span>
          <span className="shrink-0 text-xs text-subtle-foreground">
            {lastMessage ? formatListTimestamp(lastMessage.createdAt, locale, now) : ""}
          </span>
        </div>
        <div className="mt-0.5 flex items-center gap-2">
          <p className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
            {lastMessage?.body ?? ""}
          </p>
          {unreadCount > 0 && (
            <Badge
              variant="brand"
              aria-label={t("inbox.list.unreadLabel", { count: unreadCount })}
              className="shrink-0"
            >
              {unreadCount}
            </Badge>
          )}
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          {assignee ? (
            <span
              aria-label={t("inbox.list.assigneeLabel", { name: assignee.name })}
              className="inline-flex size-5 items-center justify-center rounded-full bg-surface-muted text-[10px] font-semibold text-muted-foreground"
            >
              {initials(assignee.name)}
            </span>
          ) : (
            <span className="text-[11px] text-subtle-foreground">{t("inbox.list.unassigned")}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
