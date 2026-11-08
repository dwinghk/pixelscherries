import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  size?: "sm" | "md" | "lg";
  status?: "online" | "busy" | "away" | "offline";
}

const sizes = { sm: "size-7 ui-micro", md: "size-9 text-xs", lg: "size-12 text-sm" };

const statusColor: Record<NonNullable<AvatarProps["status"]>, string> = {
  online: "bg-success",
  busy: "bg-danger",
  away: "bg-warning",
  offline: "bg-subtle-foreground",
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
          "inline-flex items-center justify-center rounded-full bg-linear-to-br from-primary to-primary-2 font-semibold text-primary-foreground",
          sizes[size]
        )}
      >
        {initials(name)}
      </div>
      {status && (
        <span
          className={cn(
            "absolute bottom-0 end-0 size-2.5 rounded-full ring-2 ring-surface",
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
  const overflow = { sm: "size-7 ui-micro", md: "size-9 text-xs", lg: "size-12 text-sm" }[size];
  return (
    <div className="flex -space-x-2 rtl:space-x-reverse">
      {shown.map((n) => (
        <Avatar key={n} name={n} size={size} className="ring-2 ring-surface" />
      ))}
      {extra > 0 && (
        <div
          className={cn(
            "inline-flex items-center justify-center rounded-full bg-border font-medium text-muted-foreground ring-2 ring-surface",
            overflow
          )}
        >
          +{extra}
        </div>
      )}
    </div>
  );
}