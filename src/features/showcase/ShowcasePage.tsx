import { Link } from "react-router-dom";
import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { componentEntries } from "./registry";

export default function ShowcasePage() {
  return (
    <div>
      <PageHeader title="UI Components" description="Browse the full design system — click a component to review it" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {componentEntries.map((entry) => (
          <Link key={entry.id} to={`/ui/components/${entry.id}`} className="group">
            <Card className="h-full transition-colors group-hover:border-primary">
              <CardContent className="p-4">
                <CardTitle className="group-hover:text-primary-text">{entry.label}</CardTitle>
                <p className="mt-1 text-xs text-subtle-foreground">{entry.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}