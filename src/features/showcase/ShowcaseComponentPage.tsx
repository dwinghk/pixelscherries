import { Link, useParams } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { componentEntries } from "./registry";

export default function ShowcaseComponentPage() {
  const { id } = useParams();
  const entry = componentEntries.find((e) => e.id === id);

  if (!entry) {
    return (
      <EmptyState
        title="Component not found"
        description="The requested component does not exist."
      />
    );
  }

  return (
    <div>
      <PageHeader title={entry.label} description={entry.description}>
        <Link
          to="/ui/components"
          className="inline-flex items-center gap-1 text-sm font-medium text-primary-text"
        >
          <ChevronLeft className="size-4 rtl:rotate-180" /> All components
        </Link>
      </PageHeader>
      <Card>
        <CardContent className="p-6">{entry.demo}</CardContent>
      </Card>
    </div>
  );
}