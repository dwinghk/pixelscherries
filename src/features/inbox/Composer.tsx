import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";
import { CalendarPlus, Paperclip, Send } from "lucide-react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Textarea } from "@/components/ui/textarea";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/toast-provider";
import { useInboxActions, useInboxState } from "./store";
import { getClient, getConversation, isWindowOpen, renderTemplateBody } from "./selectors";
import type { ApprovedTemplate } from "./types";

export function Composer({ conversationId }: { conversationId: string }) {
  const { t } = useTranslation();
  const state = useInboxState();
  const actions = useInboxActions();
  const { toast } = useToast();
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const conversation = getConversation(state, conversationId);
  const client = conversation ? getClient(state, conversation.clientId) : null;
  const windowOpen = isWindowOpen(state, conversationId, new Date());
  const canSend = windowOpen && text.trim().length > 0;

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 160)}px`;
    textarea.style.overflowY = textarea.scrollHeight > 160 ? "auto" : "hidden";
  }, [text]);

  if (!conversation || !client) return null;

  const submit = () => {
    const trimmed = text.trim();
    if (!windowOpen || !trimmed) return;
    actions.sendMessage(conversationId, trimmed);
    setText("");
    textareaRef.current?.focus();
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submit();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      submit();
    }
  };

  const sendTemplate = (template: ApprovedTemplate) => {
    actions.sendTemplate(conversationId, template.id);
    toast(t("inbox.composer.templateSent"));
  };

  const attachLabel = `${t("inbox.composer.attach")} — ${t("inbox.composer.attachComingSoon")}`;
  const newBookingLabel = `${t("inbox.composer.newBooking")} — ${t("inbox.composer.newBookingComingSoon")}`;

  return (
    <div className="border-t border-border bg-surface px-4 py-3">
      {!windowOpen && (
        <Alert variant="warning" className="mb-3">
          <p className="font-medium">{t("inbox.composer.windowClosedTitle")}</p>
          <p className="mt-0.5 text-xs">{t("inbox.composer.windowClosedBody")}</p>
        </Alert>
      )}
      <form data-testid="composer" onSubmit={handleSubmit} className="flex flex-col gap-2">
        <Textarea
          ref={textareaRef}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          disabled={!windowOpen}
          aria-label={t("inbox.composer.label")}
          placeholder={
            windowOpen
              ? t("inbox.composer.placeholder")
              : t("inbox.composer.windowClosedPlaceholder")
          }
          className="min-h-11 resize-none py-2.5"
        />
        <div className="flex flex-wrap items-center gap-1.5">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant={windowOpen ? "outline" : "primary"}
                size="sm"
              >
                {t("inbox.composer.template")}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-80 max-w-[calc(100vw-2rem)]">
              <DropdownMenuLabel>{t("inbox.composer.templates.title")}</DropdownMenuLabel>
              {state.templates.length === 0 ? (
                <div className="px-2 py-2 text-xs text-subtle-foreground">
                  {t("inbox.composer.templates.empty")}
                </div>
              ) : (
                state.templates.map((template) => (
                  <DropdownMenuItem
                    key={template.id}
                    aria-label={t("inbox.composer.templates.send", { name: template.name })}
                    onSelect={() => sendTemplate(template)}
                    className="flex-col items-start gap-0.5"
                  >
                    <span className="flex w-full items-center justify-between gap-2">
                      <span className="truncate text-sm font-medium text-foreground">
                        {template.name}
                      </span>
                      <span className="shrink-0 text-[11px] text-subtle-foreground">
                        {t(`inbox.composer.templates.language.${template.language}`)}
                      </span>
                    </span>
                    <span className="line-clamp-2 w-full whitespace-normal text-xs text-muted-foreground">
                      {renderTemplateBody(template.body, client.name, state.businessName)}
                    </span>
                  </DropdownMenuItem>
                ))
              )}
            </DropdownMenuContent>
          </DropdownMenu>

          <IconButton type="button" disabled aria-label={attachLabel} title={attachLabel}>
            <Paperclip className="size-4" aria-hidden="true" />
          </IconButton>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled
            aria-label={newBookingLabel}
            title={newBookingLabel}
            className="gap-1.5"
          >
            <CalendarPlus className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">{t("inbox.composer.newBooking")}</span>
          </Button>

          <Button type="submit" size="sm" disabled={!canSend} className="ms-auto gap-1.5">
            <Send className="size-4" aria-hidden="true" />
            {t("inbox.composer.send")}
          </Button>
        </div>
      </form>
    </div>
  );
}
