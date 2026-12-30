import { useTranslation } from "react-i18next";
import { cn } from "@/lib/cn";
import { useLocale } from "@/contexts/LocaleContext";
import { formatTime } from "@/lib/format";
import { useInboxActions } from "./store";
import { MessageStatusTicks } from "./MessageStatusTicks";
import type { Message } from "./types";

export function MessageBubble({ message }: { message: Message }) {
  const { t } = useTranslation();
  const { locale } = useLocale();
  const actions = useInboxActions();
  const outbound = message.direction === "outbound";
  const failed = message.status === "failed";

  return (
    <div className={cn("flex w-full", outbound ? "justify-end" : "justify-start")}>
      <div
        data-testid="message-bubble"
        data-status={message.status ?? undefined}
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm shadow-card sm:max-w-[75%]",
          outbound
            ? "bg-success-soft text-success-foreground"
            : "border border-border bg-surface text-foreground",
          failed && "border border-danger/40"
        )}
      >
        <p data-testid="message-body" className="whitespace-pre-wrap break-words">
          {message.body}
        </p>
        <div
          className={cn(
            "mt-1.5 flex flex-wrap items-center gap-2 ui-micro text-subtle-foreground",
            outbound && "justify-end"
          )}
        >
          {message.kind === "template" && message.templateName && (
            <span>{t("inbox.thread.templateLabel", { name: message.templateName })}</span>
          )}
          <span>{formatTime(message.createdAt, locale)}</span>
          {outbound && message.status && (
            <>
              <MessageStatusTicks status={message.status} />
              {failed && (
                <button
                  type="button"
                  onClick={() => actions.retryMessage(message.id)}
                  className="rounded text-xs font-medium text-danger underline underline-offset-2 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  {t("inbox.thread.retry")}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
