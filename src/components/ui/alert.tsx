import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type AlertTone = "brand" | "success" | "warning" | "danger" | "info" | "neutral";
export type AlertAppearance = "soft" | "solid" | "outline";

// Full class strings (never concatenated) so Tailwind's scanner emits every rule.
const appearanceClasses: Record<AlertAppearance, Record<AlertTone, string>> = {
  soft: {
    brand: "border-primary-soft bg-primary-soft text-primary-text",
    success: "border-success/30 bg-success-soft text-success-foreground",
    warning: "border-warning/30 bg-warning-soft text-warning-foreground",
    danger: "border-danger/30 bg-danger-soft text-danger-foreground",
    info: "border-info/30 bg-info-soft text-info-foreground",
    neutral: "border-border bg-surface-muted text-muted-foreground",
  },
  solid: {
    brand: "border-transparent bg-primary text-primary-foreground",
    success: "border-transparent bg-success text-success-contrast",
    warning: "border-transparent bg-warning text-warning-contrast",
    danger: "border-transparent bg-danger text-danger-contrast",
    info: "border-transparent bg-info text-info-contrast",
    neutral: "border-transparent bg-secondary text-secondary-contrast",
  },
  outline: {
    brand: "border-primary bg-transparent text-primary-text",
    success: "border-success bg-transparent text-success-foreground",
    warning: "border-warning bg-transparent text-warning-foreground",
    danger: "border-danger bg-transparent text-danger-foreground",
    info: "border-info bg-transparent text-info-foreground",
    neutral: "border-border-strong bg-transparent text-muted-foreground",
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
