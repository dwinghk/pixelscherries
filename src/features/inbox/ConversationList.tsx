import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MessageSquare, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";
import { useAuth } from "@/features/auth/AuthContext";
import { useInboxState } from "./store";
import { listConversations } from "./selectors";
import { ConversationListItem } from "./ConversationListItem";
import type { ConversationFilter } from "./types";

const FILTERS: ConversationFilter[] = ["all", "mine", "unassigned", "unread"];

export function ConversationList({
  selectedId,
  className,
}: {
  selectedId: string | null;
  className?: string;
}) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const state = useInboxState();
  const [filter, setFilter] = useState<ConversationFilter>("all");
  const [query, setQuery] = useState("");

  const rows = listConversations(state, {
    userId: user?.id ?? null,
    filter,
    query,
  });

  const clearAll = () => {
    setFilter("all");
    setQuery("");
  };

  return (
    <div data-testid="conversation-list" className={cn("flex min-h-0 flex-col", className)}>
      <div className="border-b border-border p-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute start-3 top-1/2 size-4 -translate-y-1/2 text-subtle-foreground"
            aria-hidden="true"
          />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("inbox.searchPlaceholder")}
            aria-label={t("inbox.searchLabel")}
            className="ps-9 pe-11"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t("inbox.clearSearch")}
              className="absolute end-1.5 top-1/2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:bg-surface-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
        <div
          role="group"
          aria-label={t("inbox.filters.label")}
          className="mt-2 flex flex-wrap gap-1"
        >
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              data-testid={`inbox-filter-${item}`}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={cn(
                "h-8 rounded-full px-3 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
                filter === item
                  ? "bg-brand text-primary-foreground"
                  : "bg-surface-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {t(`inbox.filters.${item}`)}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {rows.length === 0 ? (
          <EmptyState
            icon={<MessageSquare className="size-8" aria-hidden="true" />}
            title={t("inbox.list.emptyTitle")}
            description={t("inbox.list.emptyBody")}
            action={
              <Button variant="outline" size="sm" onClick={clearAll}>
                {t("inbox.list.clearFilters")}
              </Button>
            }
          />
        ) : (
          rows.map((row) => (
            <ConversationListItem
              key={row.conversation.id}
              row={row}
              selected={row.conversation.id === selectedId}
            />
          ))
        )}
      </div>
    </div>
  );
}
