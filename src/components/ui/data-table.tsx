import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/cn";
import { Pagination } from "./pagination";

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => React.ReactNode;
  sortable?: boolean;
  sortValue?: (row: T) => number | string;
  /** Responsive visibility, e.g. `hidden md:table-cell`. */
  className?: string;
}

export interface DataTableProps<T extends object> {
  columns: Column<T>[];
  rows: T[];
  pageSize?: number;
  rowKey: (row: T) => string;
  onRowClick?: (row: T) => void;
  selectedKeys?: Set<string>;
  onToggleRow?: (row: T) => void;
  selectable?: boolean;
  emptyTitle?: string;
}

export function DataTable<T extends object>({
  columns,
  rows,
  pageSize = 10,
  rowKey,
  onRowClick,
  selectedKeys,
  onToggleRow,
  selectable = false,
  emptyTitle = "No results",
}: DataTableProps<T>) {
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(null);
  const [page, setPage] = useState(1);

  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return rows;
    const dir = sort.dir === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      const av = col.sortValue!(a);
      const bv = col.sortValue!(b);
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir;
      return String(av).localeCompare(String(bv)) * dir;
    });
  }, [rows, sort, columns]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = sorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  function toggleSort(key: string) {
    setSort((s) => (s?.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));
    setPage(1);
  }

  return (
    <div>
      <div className="overflow-x-auto overscroll-x-contain" tabIndex={0} role="region" aria-label="Data table">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-start text-xs uppercase tracking-wide text-subtle-foreground">
              {selectable && (
                <th className="w-8 px-2 py-2 sm:px-3">
                  <input
                    type="checkbox"
                    aria-label="Select all"
                    className="accent-primary"
                    checked={selectedKeys?.size === rows.length && rows.length > 0}
                    onChange={(e) => e.target.checked && rows.forEach(onToggleRow!)}
                  />
                </th>
              )}
              {columns.map((col) => (
                <th key={col.key} className={cn("px-2 py-2 font-medium sm:px-3", col.className)}>
                  {col.sortable ? (
                    <button
                      className="inline-flex items-center gap-1 hover:text-foreground"
                      onClick={() => toggleSort(col.key)}
                    >
                      {col.header}
                      {sort?.key === col.key ? (sort.dir === "asc" ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />) : null}
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paged.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-3 py-10 text-center text-subtle-foreground">
                  {emptyTitle}
                </td>
              </tr>
            )}
            {paged.map((row) => {
              const key = rowKey(row);
              const selected = selectedKeys?.has(key);
              return (
                <tr
                  key={key}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  className={cn(
                    "border-b border-border last:border-0",
                    onRowClick && "cursor-pointer hover:bg-surface-subtle",
                    selected && "bg-primary-soft"
                  )}
                >
                  {selectable && (
                    <td className="px-2 py-2 sm:px-3" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        aria-label={`Select ${key}`}
                        className="accent-primary"
                        checked={selected}
                        onChange={() => onToggleRow?.(row)}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className={cn("px-2 py-2 sm:px-3", col.className)}>
                      {col.render ? col.render(row) : ((row as Record<string, unknown>)[col.key] as React.ReactNode)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && (
        <div className="flex justify-end pt-3">
          <Pagination page={safePage} pageSize={pageSize} total={sorted.length} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
}
