import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, type AlertAppearance, type AlertTone } from "@/components/ui/alert";

const tones: AlertTone[] = ["brand", "success", "warning", "danger", "info", "neutral"];
const toneLabel: Record<AlertTone, string> = {
  brand: "Brand",
  success: "Success",
  warning: "Warning",
  danger: "Danger",
  info: "Info",
  neutral: "Neutral",
};

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-sm-900 dark:text-sm-100">{title}</h3>
      {description ? <p className="mt-0.5 mb-3 text-xs text-sm-400">{description}</p> : <div className="mb-3" />}
      {children}
    </div>
  );
}

function body(tone: AlertTone) {
  return (
    <>
      <strong>{toneLabel[tone]}</strong> alert! You should check in on some of those fields below.
    </>
  );
}

const appearances: AlertAppearance[] = ["soft", "solid", "outline"];

export default function AlertsPage() {
  return (
    <div>
      <PageHeader title="Alerts" description="Contextual feedback in soft, solid and outline styles across every tone" />

      <Section title="Soft alerts" description="Tinted background, subtle border — the default appearance">
        <Card>
          <CardContent className="flex flex-col gap-3 p-5">
            {tones.map((tone) => (
              <Alert key={tone} variant={tone}>
                {body(tone)}
              </Alert>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Solid alerts" description="Filled colour with white text">
        <Card>
          <CardContent className="flex flex-col gap-3 p-5">
            {tones.map((tone) => (
              <Alert key={tone} variant={tone} appearance="solid">
                {body(tone)}
              </Alert>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Outline alerts" description="Transparent background with a coloured border and text">
        <Card>
          <CardContent className="flex flex-col gap-3 p-5">
            {tones.map((tone) => (
              <Alert key={tone} variant={tone} appearance="outline">
                {body(tone)}
              </Alert>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Pill alerts" description="Fully rounded corners in every appearance">
        <Card>
          <CardContent className="flex flex-col gap-3 p-5">
            {appearances.map((appearance) =>
              tones.slice(0, 3).map((tone) => (
                <Alert key={`${appearance}-${tone}`} variant={tone} appearance={appearance} pill>
                  {body(tone)}
                </Alert>
              ))
            )}
          </CardContent>
        </Card>
      </Section>

      <Section title="With links" description="Alerts can carry inline links">
        <Card>
          <CardContent className="flex flex-col gap-3 p-5">
            <Alert variant="brand">
              A simple brand alert with{" "}
              <a href="#" onClick={(e) => e.preventDefault()} className="font-semibold underline">
                an example link
              </a>{" "}
              Give it a click if you like.
            </Alert>
            <Alert variant="info">
              A simple info alert with{" "}
              <a href="#" onClick={(e) => e.preventDefault()} className="font-semibold underline">
                an example link
              </a>{" "}
              Give it a click if you like.
            </Alert>
            <Alert variant="danger" appearance="solid">
              A simple danger alert with{" "}
              <a href="#" onClick={(e) => e.preventDefault()} className="font-semibold underline">
                an example link
              </a>{" "}
              Give it a click if you like.
            </Alert>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
