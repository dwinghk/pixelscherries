import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type AlertTone = "brand" | "success" | "warning" | "danger" | "info" | "neutral";
export type AlertAppearance = "soft" | "solid" | "outline";

// Full class strings (never concatenated) so Tailwind's scanner emits every rule.
const appearanceClasses: Record<AlertAppearance, Record<AlertTone, string>> = {
  soft: {
    brand: "border-primary-soft bg-primary-soft text-[color:var(--acc-2)]",
    success:
      "border-green-200 bg-green-50 text-green-800 dark:border-green-900 dark:bg-green-950/40 dark:text-green-200",
    warning:
      "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200",
    danger: "border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200",
    info: "border-sky-200 bg-sky-50 text-sky-800 dark:border-sky-900 dark:bg-sky-950/40 dark:text-sky-200",
    neutral: "border-sm-200 bg-sm-100 text-sm-700 dark:border-sm-700 dark:bg-sm-800 dark:text-sm-300",
  },
  solid: {
    brand: "border-transparent bg-[var(--acc-1)] text-white",
    success: "border-transparent bg-green-500 text-white dark:bg-green-600",
    warning: "border-transparent bg-amber-500 text-white dark:bg-amber-600",
    danger: "border-transparent bg-red-500 text-white dark:bg-red-600",
    info: "border-transparent bg-sky-500 text-white dark:bg-sky-600",
    neutral: "border-transparent bg-sm-700 text-white dark:bg-sm-600",
  },
  outline: {
    brand: "border-[var(--acc-1)] bg-transparent text-[color:var(--acc-2)]",
    success: "border-green-500 bg-transparent text-green-600 dark:text-green-400",
    warning: "border-amber-500 bg-transparent text-amber-600 dark:text-amber-400",
    danger: "border-red-500 bg-transparent text-red-600 dark:text-red-400",
    info: "border-sky-500 bg-transparent text-sky-600 dark:text-sky-400",
    neutral: "border-sm-400 bg-transparent text-sm-600 dark:text-sm-300",
  },
};

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  /** Semantic colour. Defaults to `info`. */
  variant?: AlertTone;
  /** Visual treatment. Defaults to `soft`. */
  appearance?: AlertAppearance;
  /** Fully rounded corners. */
  pill?: boolean;
}

export function Alert({ className, variant = "info", appearance = "soft", pill, ...props }: AlertProps) {
  return (
    <div
      className={cn(
        "border p-3 text-sm leading-relaxed",
        appearanceClasses[appearance][variant],
        pill ? "rounded-full" : "rounded-lg",
        className
      )}
      {...props}
    />
  );
}
