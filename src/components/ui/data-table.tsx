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

  function toggleSort(key: string, sortValue: (r: T) => number | string) {
    setSort((s) => (s?.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));
    setPage(1);
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-sm-200 text-left text-xs uppercase tracking-wide text-sm-400 dark:border-sm-800">
              {selectable && (
                <th className="w-8 px-3 py-2">
                  <input
                    type="checkbox"
                    aria-label="Select all"
                    className="accent-[var(--acc-1)]"
                    checked={selectedKeys?.size === rows.length && rows.length > 0}
                    onChange={(e) => e.target.checked && rows.forEach(onToggleRow!)}
                  />
                </th>
              )}
              {columns.map((col) => (
                <th key={col.key} className="px-3 py-2 font-medium">
                  {col.sortable ? (
                    <button
                      className="inline-flex items-center gap-1 hover:text-sm-700 dark:hover:text-sm-200"
                      onClick={() => toggleSort(col.key, col.sortValue!)}
                    >
                      {col.header}
                      {sort?.key === col.key ? (sort.dir === "asc" ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />) : null}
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
                <td colSpan={columns.length} className="px-3 py-10 text-center text-sm-400">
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
                    "border-b border-sm-100 last:border-0 dark:border-sm-800/60",
                    onRowClick && "cursor-pointer hover:bg-sm-50 dark:hover:bg-sm-800/40",
                    selected && "bg-primary-soft"
                  )}
                >
                  {selectable && (
                    <td className="px-3 py-2" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        aria-label={`Select ${key}`}
                        className="accent-[var(--acc-1)]"
                        checked={selected}
                        onChange={() => onToggleRow?.(row)}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className="px-3 py-2">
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
