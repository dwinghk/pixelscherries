import { Construction } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

/** Temporary page for a product module that lands in a later slice. */
export function PlaceholderPage({ titleKey }: { titleKey: string }) {
  const { t } = useTranslation();
  return (
    <div data-testid="placeholder-page">
      <PageHeader title={t(titleKey)} />
      <Card>
        <CardContent>
          <EmptyState
            icon={<Construction className="size-8" />}
            title={t("common.comingSoonTitle")}
            description={t("common.comingSoonBody")}
          />
        </CardContent>
      </Card>
    </div>
  );
}
