import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  size?: "sm" | "md" | "lg";
  status?: "online" | "busy" | "away" | "offline";
}

const sizes = { sm: "h-7 w-7 text-[10px]", md: "h-9 w-9 text-xs", lg: "h-12 w-12 text-sm" };

const statusColor: Record<NonNullable<AvatarProps["status"]>, string> = {
  online: "bg-green-500",
  busy: "bg-red-500",
  away: "bg-amber-400",
  offline: "bg-sm-400",
};

function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts[parts.length - 1]?.[0] ?? "")).toUpperCase();
}

export function Avatar({ name, size = "md", status, className, ...props }: AvatarProps) {
  return (
    <div className={cn("relative inline-flex shrink-0", className)} title={name} {...props}>
      <div
        className={cn(
          "inline-flex items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary-2 font-semibold text-white",
          sizes[size]
        )}
      >
        {initials(name)}
      </div>
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full ring-2 ring-white dark:ring-sm-900",
            statusColor[status]
          )}
        />
      )}
    </div>
  );
}

export function AvatarGroup({
  names,
  max = 4,
  size = "md",
}: {
  names: string[];
  max?: number;
  size?: "sm" | "md" | "lg";
}) {
  const shown = names.slice(0, max);
  const extra = names.length - shown.length;
  const overflow = { sm: "h-7 w-7 text-[10px]", md: "h-9 w-9 text-xs", lg: "h-12 w-12 text-sm" }[size];
  return (
    <div className="flex -space-x-2">
      {shown.map((n) => (
        <Avatar key={n} name={n} size={size} className="ring-2 ring-white dark:ring-sm-900" />
      ))}
      {extra > 0 && (
        <div
          className={cn(
            "inline-flex items-center justify-center rounded-full bg-sm-200 font-medium text-sm-600 ring-2 ring-white dark:bg-sm-800 dark:text-sm-300",
            overflow
          )}
        >
          +{extra}
        </div>
      )}
    </div>
  );
}