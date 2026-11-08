import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  size?: "sm" | "md" | "lg";
  siblings?: number;
  showEdges?: boolean;
}

const sizeMap = {
  sm: "h-7 min-w-7 px-2 text-xs",
  md: "h-8 min-w-8 px-2.5 text-sm",
  lg: "h-10 min-w-10 px-3 text-sm",
};

function getPages(current: number, total: number, siblings: number): (number | "l" | "r")[] {
  if (total <= 1) return [1];
  const items: (number | "l" | "r")[] = [];
  const start = Math.max(2, current - siblings);
  const end = Math.min(total - 1, current + siblings);
  items.push(1);
  if (start > 2) items.push("l");
  for (let i = start; i <= end; i++) items.push(i);
  if (end < total - 1) items.push("r");
  items.push(total);
  return items;
}

export function Pagination({ page, pageSize, total, onPageChange, size = "md", siblings = 1, showEdges = false }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const btn = cn(
    "inline-flex items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface-muted disabled:opacity-40 disabled:pointer-events-none",
    sizeMap[size]
  );

  return (
    <div className="flex flex-wrap items-center gap-1 text-sm">
      {showEdges && (
        <button
          className={btn}
          disabled={page <= 1}
          onClick={() => onPageChange(1)}
          aria-label="First page"
        >
          <ChevronsLeft className="size-4 rtl:rotate-180" />
        </button>
      )}
      <button
        className={btn}
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous"
      >
        <ChevronLeft className="size-4 rtl:rotate-180" />
      </button>

      {getPages(page, pages, siblings).map((p, i) =>
        p === "l" || p === "r" ? (
          <span key={`${p}-${i}`} className="px-1 text-subtle-foreground">…</span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={cn(
              btn,
              p === page && "bg-brand font-semibold text-primary-foreground hover:bg-brand"
            )}
          >
            {p}
          </button>
        )
      )}

      <button
        className={btn}
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next"
      >
        <ChevronRight className="size-4 rtl:rotate-180" />
      </button>
      {showEdges && (
        <button
          className={btn}
          disabled={page >= pages}
          onClick={() => onPageChange(pages)}
          aria-label="Last page"
        >
          <ChevronsRight className="size-4 rtl:rotate-180" />
        </button>
      )}
    </div>
  );
}