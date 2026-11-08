import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useDirection } from "@/contexts/DirectionContext";
import { Card, CardContent } from "./card";
import { cn } from "@/lib/cn";

function Sparkline({ data, trend }: { data: number[]; trend: "up" | "down" }) {
  const rtl = useDirection() === "rtl";
  const series = rtl ? [...data].reverse() : data;
  const width = 80;
  const height = 28;
  const max = Math.max(...series);
  const min = Math.min(...series);
  const range = max - min || 1;
  const points = series
    .map((value, index) => {
      const x = (index / (series.length - 1)) * width;
      const y = height - 4 - ((value - min) / range) * (height - 8);
      return `${x},${y}`;
    })
    .join(" ");
  const color = trend === "up" ? "var(--color-chart-1)" : "var(--color-chart-2)";

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="hidden h-7 w-20 shrink-0 sm:block" aria-hidden="true">
      <polygon points={`0,${height} ${points} ${width},${height}`} fill={color} opacity="0.08" />
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function KpiStatCard({
  label,
  value,
  delta,
  deltaSuffix,
  trend = "up",
  spark,
}: {
  label: string;
  value: string;
  delta?: string;
  /** Muted text after the delta, e.g. "vs last month". */
  deltaSuffix?: string;
  trend?: "up" | "down";
  /** Optional mini trend line shown beside the value. */
  spark?: number[];
}) {
  return (
    <Card className="min-w-0">
      <CardContent className="flex min-w-0 flex-col gap-1 p-4 sm:p-5">
        <span className="ui-micro uppercase tracking-wide text-subtle-foreground">{label}</span>
        {spark ? (
          <div className="flex min-w-0 items-end justify-between gap-2">
            <span className="text-xl font-bold text-foreground sm:text-2xl">{value}</span>
            <Sparkline data={spark} trend={trend} />
          </div>
        ) : (
          <span className="text-xl font-bold text-foreground sm:text-2xl">{value}</span>
        )}
        {delta && (
          <span
            className={cn(
              "inline-flex flex-wrap items-center gap-1 ui-micro font-medium",
              trend === "up" ? "text-success-foreground" : "text-danger-foreground"
            )}
          >
            {trend === "up" ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
            <span dir="ltr">{delta}</span>
            {deltaSuffix && <span className="font-normal text-subtle-foreground">{deltaSuffix}</span>}
          </span>
        )}
      </CardContent>
    </Card>
  );
}
