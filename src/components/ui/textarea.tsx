import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-24 w-full rounded-lg border border-border-strong bg-surface px-3 py-2 text-start text-sm text-foreground placeholder:text-subtle-foreground focus:outline-2 focus:outline-offset-1 focus:outline-focus",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
