import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Progress,
  CircularProgress,
  ProgressSegments,
  ProgressSteps,
  type ProgressTone,
} from "@/components/ui/progress";

const tones: ProgressTone[] = ["brand", "success", "warning", "danger", "info", "neutral"];
const toneValues = [72, 45, 88, 30, 60, 55];

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-foreground">{title}</h3>
      {description && <p className="mt-0.5 mb-3 text-xs text-subtle-foreground">{description}</p>}
      {!description && <div className="mb-3" />}
      {children}
    </div>
  );
}

export default function ProgressPage() {
  return (
    <div>
      <PageHeader
        title="Progress"
        description="Linear bars, circular rings, stacked segments and step indicators"
      />

      <Section title="Linear bars" description="Tones with values and a trailing label">
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            {tones.map((tone, index) => (
              <Progress key={tone} value={toneValues[index]} color={tone} showLabel />
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Sizes & label inside" description="sm · md · lg — lg carries its own label">
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <Progress value={60} size="sm" />
            <Progress value={60} size="md" showLabel />
            <Progress value={60} size="lg" showLabel />
            <Progress value={92} size="lg" color="success" showLabel />
            <Progress value={35} size="lg" color="info" showLabel labelPosition="outside" />
          </CardContent>
        </Card>
      </Section>

      <Section title="Striped & indeterminate" description="Animated stripes, unknown-duration loop">
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <Progress value={65} striped />
            <Progress value={80} color="success" striped showLabel />
            <Progress value={45} size="lg" color="warning" striped showLabel />
            <Progress indeterminate aria-label="Loading" />
            <Progress indeterminate size="sm" color="info" aria-label="Loading" />
          </CardContent>
        </Card>
      </Section>

      <Section title="Circular rings" description="SVG rings with animated arcs">
        <Card>
          <CardContent className="flex flex-wrap items-center gap-8 p-5">
            <CircularProgress value={72} size={48} />
            <CircularProgress value={45} size={64} color="success" />
            <CircularProgress value={88} color="warning" />
            <CircularProgress value={30} color="info" />
            <CircularProgress value={60} strokeColor="var(--color-chart-2)" />
          </CardContent>
        </Card>
      </Section>

      <Section title="Stacked segments" description="One track, multiple tones — storage-style">
        <Card>
          <CardContent className="p-5">
            <ProgressSegments
              aria-label="Storage usage"
              segments={[
                { value: 34, color: "brand", label: "Documents" },
                { value: 26, color: "info", label: "Media" },
                { value: 18, color: "warning", label: "Backups" },
                { value: 9, color: "success", label: "Other" },
                { value: 13, label: "Free", unfilled: true },
              ]}
            />
          </CardContent>
        </Card>
      </Section>

      <Section title="Steps" description="Wizard-style numbered progress">
        <Card>
          <CardContent className="flex flex-col gap-8 p-5">
            <ProgressSteps aria-label="Checkout" current={2} steps={["Account", "Billing", "Team", "Review"]} />
            <ProgressSteps aria-label="Onboarding" current={4} steps={["Sign up", "Profile", "Workspace", "Invite", "Done"]} />
          </CardContent>
        </Card>
      </Section>

      <Section title="Skeleton loaders" description="Shimmer placeholders while content loads">
        <Card>
          <CardContent className="grid grid-cols-1 gap-6 p-5 md:grid-cols-2">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <Skeleton className="size-12 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-1/2" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="size-4/5" />
              </div>
            </div>
            <Skeleton className="h-36 w-full rounded-lg" />
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
