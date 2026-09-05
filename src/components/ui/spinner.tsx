import { cn } from "@/lib/cn";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "brand" | "neutral" | "white";
  className?: string;
}

const sizeMap = {
  sm: "h-4 w-4 border-2",
  md: "h-5 w-5 border-2",
  lg: "h-8 w-8 border-[3px]",
};

const colorMap = {
  brand: "border-sm-300 border-t-[var(--acc-1)]",
  neutral: "border-sm-300 border-t-sm-600",
  white: "border-white/30 border-t-white",
};

export function Spinner({ size = "md", color = "brand", className }: SpinnerProps) {
  return (
    <div
      className={cn("animate-spin rounded-full", sizeMap[size], colorMap[color], className)}
      role="status"
      aria-label="Loading"
    />
  );
}