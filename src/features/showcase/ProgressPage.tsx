import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Progress, CircularProgress } from "@/components/ui/progress";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-sm-900 dark:text-sm-100">{title}</h3>
      {children}
    </div>
  );
}

export default function ProgressPage() {
  return (
    <div>
      <PageHeader title="Progress" description="Linear and circular progress indicators with colors, sizes and styles" />

      <Section title="Basic">
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <Progress value={35} />
            <Progress value={70} />
            <Progress value={100} />
          </CardContent>
        </Card>
      </Section>

      <Section title="Colors">
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <Progress value={60} color="brand" />
            <Progress value={60} color="success" />
            <Progress value={60} color="warning" />
            <Progress value={60} color="danger" />
            <Progress value={60} color="neutral" />
          </CardContent>
        </Card>
      </Section>

      <Section title="Sizes">
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <Progress value={60} size="sm" />
            <Progress value={60} size="md" />
            <Progress value={60} size="lg" />
          </CardContent>
        </Card>
      </Section>

      <Section title="With Label">
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <Progress value={25} showLabel />
            <Progress value={55} color="success" showLabel />
            <Progress value={85} color="warning" showLabel />
          </CardContent>
        </Card>
      </Section>

      <Section title="Striped">
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <Progress value={70} striped />
            <Progress value={45} striped color="success" />
            <Progress value={90} striped color="danger" />
          </CardContent>
        </Card>
      </Section>

      <Section title="Circular">
        <Card>
          <CardContent className="flex flex-wrap items-center gap-8 p-5">
            <CircularProgress value={65} />
            <CircularProgress value={40} size={80} stroke={6} color="#22c55e" />
            <CircularProgress value={85} size={120} stroke={10} color="#ef4444" />
            <CircularProgress value={50} size={72} stroke={6} color="var(--acc-2)" />
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}