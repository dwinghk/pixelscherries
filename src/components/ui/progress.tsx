import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

export type ProgressTone = "brand" | "success" | "warning" | "danger" | "info" | "neutral";
/** @deprecated Use {@link ProgressTone}. */
export type ProgressColor = ProgressTone;
export type ProgressSize = "sm" | "md" | "lg";
export type ProgressLabelPosition = "outside" | "inside";

const toneBar: Record<ProgressTone, string> = {
  brand: "bg-[var(--acc-1)]",
  success: "bg-green-500 dark:bg-green-400",
  warning: "bg-amber-500 dark:bg-amber-400",
  danger: "bg-red-500 dark:bg-red-400",
  info: "bg-sky-500 dark:bg-sky-400",
  neutral: "bg-sm-500 dark:bg-sm-400",
};

const toneStroke: Record<ProgressTone, string> = {
  brand: "stroke-[var(--acc-1)]",
  success: "stroke-green-500 dark:stroke-green-400",
  warning: "stroke-amber-500 dark:stroke-amber-400",
  danger: "stroke-red-500 dark:stroke-red-400",
  info: "stroke-sky-500 dark:stroke-sky-400",
  neutral: "stroke-sm-500 dark:stroke-sm-400",
};

const sizeTrack: Record<ProgressSize, string> = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-5",
};

const trackTone = "bg-sm-200 dark:bg-sm-800";
const ringTrackTone = "stroke-sm-200 dark:stroke-sm-800";

function clampPct(value: number, max: number) {
  if (!(max > 0)) return 0;
  return Math.min(100, Math.max(0, (value / max) * 100));
}

export interface ProgressProps {
  /** Current value. Ignored when `indeterminate`. */
  value?: number;
  /** Upper bound that `value` is measured against. */
  max?: number;
  color?: ProgressTone;
  size?: ProgressSize;
  /** Animated diagonal stripes across the filled portion. */
  striped?: boolean;
  /** Render the numeric value. */
  showLabel?: boolean;
  /** Defaults to `inside` for `lg` — the tall bar carries its own label. */
  labelPosition?: ProgressLabelPosition;
  /** Unknown-duration sweep instead of a fixed value. */
  indeterminate?: boolean;
  className?: string;
  /** Applied to the track, e.g. to tweak the height for a single instance. */
  trackClassName?: string;
  "aria-label"?: string;
}

export function Progress({
  value = 0,
  max = 100,
  color = "brand",
  size = "md",
  striped,
  showLabel,
  labelPosition,
  indeterminate,
  className,
  trackClassName,
  "aria-label": ariaLabel,
}: ProgressProps) {
  const pct = clampPct(value, max);
  const position = labelPosition ?? (size === "lg" ? "inside" : "outside");
  const inside = Boolean(showLabel) && position === "inside" && !indeterminate;
  const outside = Boolean(showLabel) && position === "outside" && !indeterminate;

  return (
    <div className={cn("flex w-full items-center gap-3", className)}>
      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={indeterminate ? undefined : Math.round(pct)}
        className={cn("relative flex-1 overflow-hidden rounded-full", trackTone, sizeTrack[size], trackClassName)}
      >
        <div
          className={cn(
            "relative h-full overflow-hidden rounded-full",
            toneBar[color],
            indeterminate
              ? "progress-indeterminate w-2/5"
              : "progress-grow transition-[width] duration-500 ease-out motion-reduce:transition-none"
          )}
          style={indeterminate ? undefined : { width: `${pct}%` }}
        >
          {striped && <span aria-hidden="true" className="progress-striped absolute inset-0" />}
        </div>
        {inside && (
          <span
            className={cn(
              "absolute inset-y-0 right-2 flex items-center text-[10px] font-semibold tabular-nums",
              pct >= 88 ? "text-white/95" : "text-sm-500 dark:text-sm-400"
            )}
          >
            {Math.round(pct)}%
          </span>
        )}
      </div>
      {outside && (
        <span className="w-9 shrink-0 text-right text-xs font-medium tabular-nums text-sm-500 dark:text-sm-400">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}

export interface CircularProgressProps {
  value: number;
  /** Outer diameter in pixels. */
  size?: number;
  /** Ring thickness. Derived from `size` when omitted. */
  stroke?: number;
  color?: ProgressTone;
  /** Raw CSS color for the arc — overrides `color`. */
  strokeColor?: string;
  showLabel?: boolean;
  className?: string;
  "aria-label"?: string;
}

function defaultStroke(size: number) {
  if (size <= 48) return 4;
  if (size <= 64) return 5;
  return 6;
}

export function CircularProgress({
  value,
  size = 88,
  stroke,
  color = "brand",
  strokeColor,
  showLabel = true,
  className,
  "aria-label": ariaLabel,
}: CircularProgressProps) {
  const pct = clampPct(value, 100);
  const width = stroke ?? defaultStroke(size);
  const r = (size - width) / 2;
  const circumference = 2 * Math.PI * r;
  const offset = circumference * (1 - pct / 100);

  const arcStyle = {
    "--progress-ring-circumference": `${circumference}`,
    ...(strokeColor ? { stroke: strokeColor } : {}),
  } as CSSProperties;

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={width} className={ringTrackTone} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={width}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={arcStyle}
          className={cn("progress-ring-arc", !strokeColor && toneStroke[color])}
        />
      </svg>
      {showLabel && (
        <span
          className={cn(
            "absolute inset-0 flex items-center justify-center font-semibold tabular-nums text-sm-900 dark:text-sm-100",
            size <= 48 ? "text-[10px]" : size <= 72 ? "text-xs" : "text-sm"
          )}
        >
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}

export interface ProgressSegment {
  /** Share of the track, in percent. */
  value: number;
  color?: ProgressTone;
  label?: string;
  /** Keep the segment in the legend but leave its slice of the track empty. */
  unfilled?: boolean;
}

export interface ProgressSegmentsProps {
  segments: ProgressSegment[];
  size?: ProgressSize;
  showLegend?: boolean;
  className?: string;
  "aria-label"?: string;
}

export function ProgressSegments({
  segments,
  size = "md",
  showLegend = true,
  className,
  "aria-label": ariaLabel,
}: ProgressSegmentsProps) {
  const hasLegend = showLegend && segments.some((s) => s.label);

  return (
    <div className={cn("w-full", className)}>
      <div
        role="progressbar"
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn("flex w-full overflow-hidden rounded-full", trackTone, sizeTrack[size])}
      >
        {segments.map((segment, index) =>
          segment.unfilled ? null : (
            <div
              key={segment.label ?? index}
              className={cn("h-full", toneBar[segment.color ?? "brand"])}
              style={{ width: `${Math.max(0, segment.value)}%` }}
            />
          )
        )}
      </div>
      {hasLegend && (
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
          {segments.map((segment, index) => (
            <span
              key={segment.label ?? index}
              className="inline-flex items-center gap-1.5 text-xs text-sm-500 dark:text-sm-400"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 shrink-0 rounded-full",
                  segment.unfilled
                    ? "ring-1 ring-sm-300 dark:ring-sm-700"
                    : toneBar[segment.color ?? "brand"]
                )}
              />
              {segment.label}
              <span className="tabular-nums">· {Math.round(segment.value)}%</span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export interface ProgressStepsProps {
  steps: Array<string | { label: string }>;
  /** Zero-based index of the active step. */
  current: number;
  className?: string;
  "aria-label"?: string;
}

export function ProgressSteps({ steps, current, className, "aria-label": ariaLabel }: ProgressStepsProps) {
  const items = steps.map((step) => (typeof step === "string" ? { label: step } : step));

  return (
    <ol aria-label={ariaLabel} className={cn("flex w-full items-start", className)}>
      {items.map((step, index) => {
        const done = index < current;
        const active = index === current;
        return (
          <li key={step.label} className="relative flex flex-1 flex-col items-center gap-2">
            {index > 0 && (
              <span
                aria-hidden="true"
                className={cn(
                  "absolute right-1/2 top-4 h-0.5 w-full -translate-y-1/2 rounded-full",
                  index <= current ? toneBar.brand : "bg-sm-200 dark:bg-sm-800"
                )}
              />
            )}
            <span
              className={cn(
                "relative z-10 flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                done && cn(toneBar.brand, "text-white"),
                active && "border-2 border-[var(--acc-1)] bg-white text-[var(--acc-1)] dark:bg-sm-900",
                !done && !active && "border border-sm-200 bg-white text-sm-400 dark:border-sm-700 dark:bg-sm-900"
              )}
            >
              {done ? <Check className="h-4 w-4" /> : index + 1}
            </span>
            <span
              className={cn(
                "text-center text-[11px] font-medium",
                active ? "text-sm-900 dark:text-sm-100" : "text-sm-500 dark:text-sm-400"
              )}
              aria-current={active ? "step" : undefined}
            >
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
