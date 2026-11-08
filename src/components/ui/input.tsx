import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-10 w-full rounded-lg border border-border-strong bg-surface px-3 text-start text-sm text-foreground placeholder:text-subtle-foreground focus:outline-2 focus:outline-offset-1 focus:outline-focus disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
