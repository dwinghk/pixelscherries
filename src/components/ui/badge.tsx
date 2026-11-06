import type { HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium",
  {
    variants: {
      variant: {
        neutral: "bg-sm-100 text-sm-600 dark:bg-sm-800 dark:text-sm-300",
        brand: "bg-primary-soft text-[color:var(--acc-2)]",
        success: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
        warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
        danger: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
        info: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
      },
    },
    defaultVariants: { variant: "neutral" },
  }
);

export type BadgeVariant = NonNullable<VariantProps<typeof badgeVariants>["variant"]>;
export type BadgeSize = "sm" | "md" | "lg";

const bubbleTone: Record<BadgeVariant, string> = {
  neutral: "bg-sm-600 text-white dark:bg-sm-500",
  brand: "bg-[var(--acc-1)] text-white",
  success: "bg-green-500 text-white",
  warning: "bg-amber-500 text-white",
  danger: "bg-red-500 text-white",
  info: "bg-sky-500 text-white",
};

const bubbleSize: Record<BadgeSize, string> = {
  sm: "h-4 min-w-4 px-1 text-[9px]",
  md: "h-5 min-w-5 px-1.5 text-[10px]",
  lg: "h-6 min-w-6 px-2 text-xs",
};

const dotSize: Record<BadgeSize, string> = {
  sm: "h-1.5 w-1.5",
  md: "h-2 w-2",
  lg: "h-2.5 w-2.5",
};

const bubbleAnchored = "absolute right-0 top-0 -translate-y-1/2 translate-x-1/2";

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
        "rounded-full ring-2 ring-white dark:ring-sm-900",
        dotSize[size],
        tone,
        anchored && bubbleAnchored
      )}
    />
  ) : (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold leading-none tabular-nums ring-2 ring-white dark:ring-sm-900",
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
