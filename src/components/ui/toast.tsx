import { X } from "lucide-react";
import type { ReactNode } from "react";

export function Toast({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-border bg-surface px-4 py-3 shadow-card-lg">
      <span className="mt-0.5 size-2 shrink-0 rounded-full bg-success" />
      <div className="max-w-72 text-sm text-foreground">{children}</div>
      <button onClick={onClose} aria-label="Close">
        <X className="size-4 text-subtle-foreground" />
      </button>
    </div>
  );
}
