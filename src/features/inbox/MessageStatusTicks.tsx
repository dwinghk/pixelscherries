import { AlertCircle, Check, CheckCheck, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/cn";
import type { MessageStatus } from "./types";

const iconClass = "size-3.5 shrink-0";

export function MessageStatusTicks({ status }: { status: MessageStatus }) {
  const { t } = useTranslation();
  const label = t(`inbox.status.${status}`);

  let icon;
  switch (status) {
    case "sending":
      icon = <Clock className={iconClass} aria-hidden="true" />;
      break;
    case "sent":
      icon = <Check className={iconClass} aria-hidden="true" />;
      break;
    case "delivered":
      icon = <CheckCheck className={iconClass} aria-hidden="true" />;
      break;
    case "read":
      icon = <CheckCheck className={cn(iconClass, "text-info-foreground")} aria-hidden="true" />;
      break;
    default:
      icon = <AlertCircle className={cn(iconClass, "text-danger")} aria-hidden="true" />;
      break;
  }

  return (
    <span
      data-testid="message-status"
      data-status={status}
      className={cn("inline-flex items-center", status === "failed" && "text-danger")}
    >
      {icon}
      <span className="sr-only">{label}</span>
    </span>
  );
}
