import { format } from "date-fns";

export function fmtDate(d: Date | number | string, pattern = "MMM d, yyyy"): string {
  return format(new Date(d), pattern);
}
