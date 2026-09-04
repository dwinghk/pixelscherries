import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="breadcrumb" className="flex items-center gap-1 text-sm text-sm-400">
      {items.map((c, i) => (
        <Fragment key={c.label}>
          {i > 0 && <ChevronRight className="h-3.5 w-3.5" />}
          {c.href ? (
            <Link to={c.href} className="hover:text-sm-700 dark:hover:text-sm-200">{c.label}</Link>
          ) : (
            <span className="font-medium text-sm-700 dark:text-sm-200">{c.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  );
}
