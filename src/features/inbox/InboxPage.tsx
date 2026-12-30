import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { MessageSquare } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import { cn } from "@/lib/cn";
import { useInboxState } from "./store";
import { getConversation } from "./selectors";
import { ConversationList } from "./ConversationList";
import { Thread } from "./Thread";
import { ClientPanel } from "./ClientPanel";

export default function InboxPage() {
  const { t } = useTranslation();
  const { conversationId } = useParams<{ conversationId: string }>();
  const state = useInboxState();
  const conversation = conversationId ? getConversation(state, conversationId) : null;
  const [clientPanelOpen, setClientPanelOpen] = useState(false);

  useEffect(() => {
    setClientPanelOpen(false);
  }, [conversationId]);

  return (
    <div
      data-testid="inbox-page"
      className="flex h-[calc(100dvh-8.5rem)] min-h-[28rem] flex-col md:h-[calc(100dvh-9.25rem)]"
    >
      <PageHeader title={t("inbox.title")} />
      <div className="flex min-h-0 flex-1 overflow-hidden rounded-xl border border-border bg-surface shadow-card">
        <ConversationList
          selectedId={conversationId ?? null}
          className={cn(
            "w-full flex-col md:flex md:w-[340px] md:shrink-0 md:border-e md:border-border",
            conversationId ? "hidden md:flex" : "flex"
          )}
        />
        <div className={cn("min-w-0 flex-1", conversationId ? "flex" : "hidden md:flex")}>
          {conversationId ? (
            conversation ? (
              <Thread
                key={conversationId}
                conversationId={conversationId}
                onOpenClient={() => setClientPanelOpen(true)}
              />
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center">
                <h2 className="text-sm font-semibold text-foreground">
                  {t("inbox.thread.notFoundTitle")}
                </h2>
                <p className="max-w-xs text-xs text-subtle-foreground">
                  {t("inbox.thread.notFoundBody")}
                </p>
                <Link
                  to="/inbox"
                  className="mt-2 inline-flex h-10 items-center rounded-lg border border-border-strong bg-surface px-4 text-sm font-medium text-foreground hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                >
                  {t("inbox.thread.back")}
                </Link>
              </div>
            )
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-2 p-8 text-center">
              <MessageSquare className="size-8 text-subtle-foreground" aria-hidden="true" />
              <h2 className="text-sm font-semibold text-foreground">
                {t("inbox.thread.selectTitle")}
              </h2>
              <p className="max-w-xs text-xs text-subtle-foreground">
                {t("inbox.thread.selectBody")}
              </p>
            </div>
          )}
        </div>
        {conversation && (
          <aside
            aria-label={t("inbox.thread.clientDetails")}
            className="hidden w-[340px] shrink-0 border-s border-border xl:flex"
          >
            <div className="min-h-0 flex-1 overflow-y-auto">
              <ClientPanel key={conversation.clientId} clientId={conversation.clientId} />
            </div>
          </aside>
        )}
      </div>

      {conversation && (
        <Drawer open={clientPanelOpen} onOpenChange={setClientPanelOpen}>
          <DrawerContent closeLabel={t("inbox.clientPanel.close")} className="w-[360px]">
            <DrawerTitle className="sr-only">{t("inbox.clientPanel.title")}</DrawerTitle>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <ClientPanel key={conversation.clientId} clientId={conversation.clientId} />
            </div>
          </DrawerContent>
        </Drawer>
      )}
    </div>
  );
}
