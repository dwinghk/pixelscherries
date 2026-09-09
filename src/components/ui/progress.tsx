import { cn } from "@/lib/cn";

export type ProgressColor = "brand" | "success" | "warning" | "danger" | "neutral";
export type ProgressSize = "sm" | "md" | "lg";

export interface ProgressProps {
  value: number;
  color?: ProgressColor;
  size?: ProgressSize;
  striped?: boolean;
  showLabel?: boolean;
  className?: string;
}

const colorMap: Record<ProgressColor, string> = {
  brand: "var(--acc-1)",
  success: "#22c55e",
  warning: "#f59e0b",
  danger: "#ef4444",
  neutral: "#64748b",
};

const sizeMap: Record<ProgressSize, string> = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

const stripe = "repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0px, rgba(255,255,255,0.25) 8px, transparent 8px, transparent 16px)";

export function Progress({ value, color = "brand", size = "md", striped, showLabel, className }: ProgressProps) {
  const v = Math.min(100, Math.max(0, value));
  return (
    <div className={cn("flex w-full items-center gap-2", className)}>
      <div className={cn("flex-1 overflow-hidden rounded-full bg-sm-200 dark:bg-sm-800", sizeMap[size])}>
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${v}%`,
            backgroundColor: colorMap[color],
            ...(striped ? { backgroundImage: stripe } : {}),
          }}
        />
      </div>
      {showLabel && <span className="w-10 shrink-0 text-right text-xs text-sm-400">{v}%</span>}
    </div>
  );
}

export function CircularProgress({
  value,
  size = 96,
  stroke = 8,
  color = "var(--acc-1)",
  showLabel = true,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  showLabel?: boolean;
}) {
  const v = Math.min(100, Math.max(0, value));
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (v / 100) * c;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-sm-200)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-all"
        />
      </svg>
      {showLabel && <span className="absolute text-sm font-semibold text-sm-900 dark:text-sm-100">{v}%</span>}
    </div>
  );
}