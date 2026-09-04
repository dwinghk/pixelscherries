import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ page, pageSize, total, onPageChange }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="flex items-center gap-1 text-sm">
      <button
        className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-sm-100 disabled:opacity-40 dark:hover:bg-sm-800"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        aria-label="Previous"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          className={cn(
            "h-8 min-w-8 rounded-md px-2",
            p === page ? "bg-brand font-semibold text-white" : "hover:bg-sm-100 dark:hover:bg-sm-800"
          )}
        >
          {p}
        </button>
      ))}
      <button
        className="inline-flex h-8 w-8 items-center justify-center rounded-md hover:bg-sm-100 disabled:opacity-40 dark:hover:bg-sm-800"
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        aria-label="Next"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </div>
  );
}
