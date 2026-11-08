import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarGroup } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {children}
    </div>
  );
}

const palette = [
  "from-primary to-primary-2",
  "from-sky-400 to-blue-600",
  "from-emerald-400 to-teal-600",
  "from-fuchsia-400 to-purple-600",
  "from-amber-400 to-orange-600",
];

export default function AvatarsPage() {
  return (
    <div>
      <PageHeader title="Avatars" description="User avatars with initials, status indicators and stacked groups" />

      <Section title="Sizes">
        <Card>
          <CardContent className="flex items-end gap-5 p-5">
            <div className="flex flex-col items-center gap-2">
              <Avatar name="Alex Morgan" size="sm" />
              <span className="text-xs text-subtle-foreground">Small</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar name="Alex Morgan" size="md" />
              <span className="text-xs text-subtle-foreground">Medium</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar name="Alex Morgan" size="lg" />
              <span className="text-xs text-subtle-foreground">Large</span>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section title="With Status">
        <Card>
          <CardContent className="flex items-end gap-6 p-5">
            <div className="flex flex-col items-center gap-2">
              <Avatar name="Alex Morgan" status="online" />
              <span className="text-xs text-subtle-foreground">Online</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar name="Alex Morgan" status="busy" />
              <span className="text-xs text-subtle-foreground">Busy</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar name="Alex Morgan" status="away" />
              <span className="text-xs text-subtle-foreground">Away</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar name="Alex Morgan" status="offline" />
              <span className="text-xs text-subtle-foreground">Offline</span>
            </div>
          </CardContent>
        </Card>
      </Section>

      <Section title="Avatar Group">
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            <AvatarGroup names={["Melissa Smith", "Jason Momoa", "Kamala Hars", "Diego Sanch"]} />
            <AvatarGroup names={["Melissa Smith", "Jason Momoa", "Kamala Hars", "Diego Sanch", "Jake Sully"]} max={4} />
            <AvatarGroup names={["Melissa Smith", "Jason Momoa", "Kamala Hars"]} size="lg" />
          </CardContent>
        </Card>
      </Section>

      <Section title="With Name & Title">
        <Card>
          <CardContent className="flex flex-col gap-4 p-5">
            {[
              { name: "Melissa Smith", role: "UI Developer" },
              { name: "Jason Momoa", role: "React Developer" },
              { name: "Kamala Hars", role: "Testing" },
            ].map((m) => (
              <div key={m.name} className="flex items-center gap-3">
                <Avatar name={m.name} />
                <div>
                  <p className="text-sm font-medium text-foreground">{m.name}</p>
                  <p className="text-xs text-subtle-foreground">{m.role}</p>
                </div>
                <Badge variant="brand" className="ms-auto">Active</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Initials Colors">
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            {palette.map((gradient, i) => (
              <div
                key={gradient}
                className={`inline-flex size-10 items-center justify-center rounded-full bg-linear-to-br ${gradient} text-xs font-semibold text-primary-foreground`}
              >
                {["AM", "JR", "KH", "DS", "JS"][i]}
              </div>
            ))}
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}