import { PageHeader } from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Image } from "@/components/ui/image";

function svgSrc(hue: string): string {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='${hue}'/><stop offset='100%' stop-color='#0f172a'/></linearGradient></defs><rect width='400' height='300' fill='url(#g)'/><circle cx='200' cy='150' r='70' fill='rgba(255,255,255,0.25)'/><rect x='40' y='40' width='120' height='90' rx='12' fill='rgba(255,255,255,0.18)'/></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>
      {children}
    </div>
  );
}

export default function ImagesPage() {
  return (
    <div>
      <PageHeader title="Images" description="Responsive images with shape, object-fit and aspect-ratio options" />

      <Section title="Rounded Corners">
        <Card>
          <CardContent className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-4">
            {[
              { label: "Rounded", rounded: "sm" as const },
              { label: "Rounded-lg", rounded: "md" as const },
              { label: "Rounded-xl", rounded: "lg" as const },
              { label: "Circle", rounded: "full" as const },
            ].map((v) => (
              <div key={v.label} className="flex flex-col gap-2">
                <Image src={svgSrc("#f59e0b")} alt={v.label} rounded={v.rounded} />
                <span className="text-xs text-subtle-foreground">{v.label}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Object Fit">
        <Card>
          <CardContent className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-3">
            {[
              { label: "Cover", fit: "cover" as const },
              { label: "Contain", fit: "contain" as const },
              { label: "Fill", fit: "fill" as const },
            ].map((v) => (
              <div key={v.label} className="flex flex-col gap-2">
                <div className="h-40 overflow-hidden rounded-lg border border-border">
                  <Image src={svgSrc("#6366f1")} alt={v.label} rounded="none" fit={v.fit} className="h-40" />
                </div>
                <span className="text-xs text-subtle-foreground">{v.label}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Aspect Ratio">
        <Card>
          <CardContent className="grid grid-cols-2 gap-4 p-5 sm:grid-cols-4">
            {[
              { label: "Video (16:9)", ratio: "video" as const },
              { label: "Square", ratio: "square" as const },
              { label: "4:3", ratio: "4/3" as const },
              { label: "3:4", ratio: "3/4" as const },
            ].map((v) => (
              <div key={v.label} className="flex flex-col gap-2">
                <Image src={svgSrc("#14b8a6")} alt={v.label} ratio={v.ratio} />
                <span className="text-xs text-subtle-foreground">{v.label}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </Section>

      <Section title="Hover Zoom">
        <Card>
          <CardContent className="p-5">
            <div className="group overflow-hidden rounded-lg">
              <Image
                src={svgSrc("#ec4899")}
                alt="Hover zoom"
                rounded="none"
                className="transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          </CardContent>
        </Card>
      </Section>
    </div>
  );
}