import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-24 w-full rounded-lg border border-sm-200 bg-white px-3 py-2 text-sm text-sm-900 placeholder:text-sm-400 focus:outline-2 focus:outline-offset-1 focus:outline-brand dark:border-sm-700 dark:bg-sm-950 dark:text-sm-100",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";
