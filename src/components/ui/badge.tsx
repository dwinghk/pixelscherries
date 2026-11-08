import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "bg-surface-muted text-muted-foreground",
        brand: "bg-primary-soft text-primary-text",
        success: "bg-success-soft text-success-foreground",
        warning: "bg-warning-soft text-warning-foreground",
        danger: "bg-danger-soft text-danger-foreground",
        info: "bg-info-soft text-info-foreground",
      },
    },
    defaultVariants: { variant: "neutral" },
  }
);

export type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;
export type BadgeSize = "sm" | "md" | "lg";

const bubbleTone: Record<BadgeVariant, string> = {
  neutral: "bg-secondary text-secondary-contrast",
  brand: "bg-primary text-primary-foreground",
  success: "bg-success text-success-contrast",
  warning: "bg-warning text-warning-contrast",
  danger: "bg-danger text-danger-contrast",
  info: "bg-info text-info-contrast",
};

const bubbleSize: Record<BadgeSize, string> = {
  sm: "h-4 min-w-4 px-1 ui-micro",
  md: "h-5 min-w-5 px-1.5 ui-micro",
  lg: "h-6 min-w-6 px-2 text-xs",
};

const dotSize: Record<BadgeSize, string> = {
  sm: "size-1.5",
  md: "size-2",
  lg: "size-2.5",
};

const bubbleAnchored = "absolute end-0 top-0 -translate-y-1/2 ltr:translate-x-1/2 rtl:-translate-x-1/2";

export interface BadgeProps
  extends Omit<HTMLAttributes<HTMLSpanElement>, "content">,
    VariantProps<typeof badgeVariants> {
  /**
   * Content of the notification bubble. Its presence (or `dot`) switches the
   * badge into notification mode, where `children` is treated as the anchor.
   * Without children the bubble renders inline.
   */
  content?: string | number;
  /** Numeric content above this bound renders as `maxCount+`. Defaults to `99`. */
  maxCount?: number;
  /** Render a dot instead of content. Takes precedence over `content`. */
  dot?: boolean;
  /** Bubble/dot size in notification mode. */
  size?: BadgeSize;
}

export function Badge({
  className,
  variant,
  content,
  maxCount = 99,
  dot,
  size = "md",
  children,
  ...props
}: BadgeProps) {
  const notification = Boolean(dot) || content !== undefined;

  if (!notification) {
    return (
      <span className={cn(badgeVariants({ variant }), className)} {...props}>
        {children}
      </span>
    );
  }

  const anchored = Boolean(children);
  const tone = bubbleTone[variant ?? "neutral"];
  const label =
    typeof content === "number" && content > maxCount ? `${maxCount}+` : content;

  const bubble = dot ? (
    <span
      aria-hidden="true"
      className={cn(
        "rounded-full ring-2 ring-surface",
        dotSize[size],
        tone,
        anchored && bubbleAnchored
      )}
    />
  ) : (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold leading-none tabular-nums ring-2 ring-surface",
        bubbleSize[size],
        tone,
        anchored && bubbleAnchored
      )}
    >
      {label}
    </span>
  );

  return (
    <span className={cn(anchored ? "relative inline-flex" : "inline-flex", className)} {...props}>
      {children}
      {bubble}
    </span>
  );
}
