import { cn } from "@/lib/cn";

export function Spinner({ className }: { className?: string }) {
  return (
    <div
      className={cn("h-5 w-5 animate-spin rounded-full border-2 border-sm-300 border-t-[var(--acc-1)]", className)}
      role="status"
      aria-label="Loading"
    />
  );
}
