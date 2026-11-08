import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {children}
    </div>
  );
}

export default function SpinnersPage() {
  return (
    <div>
      <PageHeader title="Spinners" description="Loading indicators in various sizes, colors and contexts" />

      <Section title="Sizes">
        <Card>
          <CardContent className="flex items-center gap-8 p-5">
            <div className="flex flex-col items-center gap-2">
              <Spinner size="sm" />
              <span className="text-xs text-subtle-foreground">Small</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner size="md" />
              <span className="text-xs text-subtle-foreground">Medium</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner size="lg" />
              <span className="text-xs text-subtle-foreground">Large</span>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section title="Colors">
        <Card>
          <CardContent className="flex items-center gap-8 p-5">
            <div className="flex flex-col items-center gap-2">
              <Spinner color="brand" />
              <span className="text-xs text-subtle-foreground">Brand</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Spinner color="neutral" />
              <span className="text-xs text-subtle-foreground">Neutral</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex size-16 items-center justify-center rounded-lg bg-inverse-surface">
                <Spinner color="white" />
              </div>
              <span className="text-xs text-subtle-foreground">White</span>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section title="With text">
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <Spinner size="sm" />
            <span className="text-sm text-muted-foreground">Loading…</span>
          </CardContent>
        </Card>
      </Section>

      <Section title="Inside a button">
        <Card>
          <CardContent className="flex items-center gap-3 p-5">
            <Button disabled>
              <Spinner size="sm" color="white" className="me-2" />
              Saving…
            </Button>
            <Button variant="outline">
              <Spinner size="sm" className="me-2" />
              Refreshing
            </Button>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}