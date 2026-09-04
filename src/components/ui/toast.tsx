import { X } from "lucide-react";
import type { ReactNode } from "react";

export function Toast({ children, onClose }: { children: ReactNode; onClose: () => void }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-sm-200 bg-white px-4 py-3 shadow-card-lg dark:border-sm-700 dark:bg-sm-900">
      <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-green-500" />
      <div className="max-w-72 text-sm text-sm-700 dark:text-sm-200">{children}</div>
      <button onClick={onClose} aria-label="Close">
        <X className="h-4 w-4 text-sm-400" />
      </button>
    </div>
  );
}
