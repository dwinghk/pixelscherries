import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio";
import { Switch } from "@/components/ui/switch";
import type { ControlSize, ControlTone } from "@/components/ui/tone";

const tones: ControlTone[] = ["brand", "success", "warning", "danger", "info", "neutral"];
const sizes: ControlSize[] = ["sm", "md", "lg"];

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="text-sm font-semibold text-sm-900 dark:text-sm-100">{title}</h3>
      {description ? <p className="mt-0.5 mb-3 text-xs text-sm-400">{description}</p> : <div className="mb-3" />}
      {children}
    </div>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="flex items-center gap-2.5 text-sm text-sm-600 dark:text-sm-300">
      {children}
      <span>{label}</span>
    </label>
  );
}

function Swatch({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      {children}
      <span className="text-xs capitalize text-sm-400">{label}</span>
    </div>
  );
}

export default function CheckboxRadioPage() {
  return (
    <div>
      <PageHeader
        title="Checkbox & Radio"
        description="Checkboxes, radio groups and switches with sizes, colors and states"
      />

      <Section title="Checkbox states" description="Unchecked, checked, indeterminate and disabled">
        <Card>
          <CardContent className="flex flex-wrap items-center gap-6 p-5">
            <Row label="Unchecked">
              <Checkbox />
            </Row>
            <Row label="Checked">
              <Checkbox defaultChecked />
            </Row>
            <Row label="Indeterminate">
              <Checkbox checked="indeterminate" />
            </Row>
            <Row label="Disabled">
              <Checkbox disabled />
            </Row>
            <Row label="Disabled checked">
              <Checkbox disabled defaultChecked />
            </Row>
          </CardContent>
        </Card>
      </Section>

      <Section title="Checkbox sizes" description="sm · md · lg">
        <Card>
          <CardContent className="flex flex-wrap items-center gap-8 p-5">
            {sizes.map((size) => (
              <Swatch key={size} label={size}>
                <Checkbox size={size} defaultChecked />
              </Swatch>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Checkbox colors" description="Fill colour applied while checked or indeterminate">
        <Card>
          <CardContent className="flex flex-wrap items-center gap-6 p-5">
            {tones.map((tone) => (
              <Swatch key={tone} label={tone}>
                <Checkbox color={tone} defaultChecked aria-label={`${tone} checkbox`} />
              </Swatch>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Radio groups" description="Color and size on the same control">
        <Card>
          <CardContent className="flex flex-col gap-6 p-5">
            <div className="flex flex-wrap items-center gap-6">
              {tones.map((tone) => (
                <Swatch key={tone} label={tone}>
                  <RadioGroup defaultValue="on">
                    <RadioGroupItem value="on" color={tone} aria-label={`${tone} radio`} />
                  </RadioGroup>
                </Swatch>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-6">
              {sizes.map((size) => (
                <Swatch key={size} label={size}>
                  <RadioGroup defaultValue="on">
                    <RadioGroupItem value="on" size={size} aria-label={`${size} radio`} />
                  </RadioGroup>
                </Swatch>
              ))}
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section title="Switches" description="Track colour and size in the on state">
        <Card>
          <CardContent className="flex flex-col gap-6 p-5">
            <div className="flex flex-wrap items-center gap-6">
              {tones.map((tone) => (
                <Swatch key={tone} label={tone}>
                  <Switch color={tone} defaultChecked aria-label={`${tone} switch`} />
                </Swatch>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-6">
              {sizes.map((size) => (
                <Swatch key={size} label={size}>
                  <Switch size={size} defaultChecked aria-label={`${size} switch`} />
                </Swatch>
              ))}
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section title="With labels" description="Selection controls paired with a caption">
        <Card>
          <CardContent className="p-5">
            <fieldset className="w-64 rounded-lg border border-sm-200 p-4 dark:border-sm-700">
              <legend className="px-1 text-xs font-medium text-sm-500">Login options</legend>
              <div className="flex flex-col gap-3">
                <Row label="Remember me">
                  <Checkbox defaultChecked />
                </Row>
                <Row label="Subscribe to newsletter">
                  <Checkbox />
                </Row>
                <Row label="Email notifications">
                  <Switch size="sm" color="success" defaultChecked />
                </Row>
              </div>
            </fieldset>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}
