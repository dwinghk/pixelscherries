import { useTranslation } from "react-i18next";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import type { BusinessStatus } from "./types";

export function AdminStatusBadge({ status }: { status: BusinessStatus }) {
  const { t } = useTranslation();
  return (
    <Badge variant={status === "active" ? "success" : "warning"}>
      {t(`admin.status.${status}`)}
    </Badge>
  );
}

export function AdminLoadingState() {
  const { t } = useTranslation();
  return (
    <div className="flex items-center justify-center py-16">
      <Spinner />
      <span className="sr-only">{t("admin.common.loading")}</span>
    </div>
  );
}

export function AdminErrorState({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation();
  return (
    <Alert variant="danger" role="alert" className="flex flex-wrap items-center justify-between gap-3">
      <span>{t("admin.common.loadError")}</span>
      <Button type="button" variant="outline" size="sm" onClick={onRetry}>
        {t("admin.common.retry")}
      </Button>
    </Alert>
  );
}
