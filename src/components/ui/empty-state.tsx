import type { ReactNode } from "react";

export function EmptyState({ icon, title, description, action }: { icon?: ReactNode; title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
      {icon && <div className="text-sm-300">{icon}</div>}
      <p className="text-sm font-medium text-sm-700 dark:text-sm-200">{title}</p>
      {description && <p className="max-w-xs text-xs text-sm-400">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
