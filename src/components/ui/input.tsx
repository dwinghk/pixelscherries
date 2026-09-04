import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-10 w-full rounded-lg border border-sm-200 bg-white px-3 text-sm text-sm-900 placeholder:text-sm-400 focus:outline-2 focus:outline-offset-1 focus:outline-brand disabled:opacity-50 dark:border-sm-700 dark:bg-sm-950 dark:text-sm-100",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";
