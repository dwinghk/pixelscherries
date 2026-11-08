import { cn } from "@/lib/cn";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "brand" | "neutral" | "white";
  className?: string;
}

const sizeMap = {
  sm: "size-4 border-2",
  md: "size-5 border-2",
  lg: "size-8 border-[3px]",
};

const colorMap = {
  brand: "border-border-strong border-t-primary",
  neutral: "border-border-strong border-t-secondary",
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