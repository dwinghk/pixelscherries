import { useState } from "react";
import {
  addDays,
  addMonths,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isSameMonth,
  isToday,
  startOfDay,
  startOfMonth,
  subDays,
} from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { ControlTone } from "./tone";

const WEEKDAYS_SHORT = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const WEEKDAYS_LONG = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const eventChip: Record<ControlTone, string> = {
  brand: "bg-primary-soft text-[color:var(--acc-2)]",
  success: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
  danger: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  info: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  neutral: "bg-sm-100 text-sm-600 dark:bg-sm-800 dark:text-sm-300",
};

export interface CalendarEvent {
  id?: string;
  date: Date;
  title: string;
  color?: ControlTone;
}

export type CalendarSize = "sm" | "lg";

export interface CalendarProps {
  selected?: Date | null;
  onSelect?: (date: Date) => void;
  /** Controlled visible month. */
  month?: Date;
  onMonthChange?: (month: Date) => void;
  minDate?: Date;
  maxDate?: Date;
  /** Reject individual dates, e.g. weekends. */
  disabledDate?: (date: Date) => boolean;
  /** `lg` is a full-width month grid with tall cells and event chips. */
  size?: CalendarSize;
  events?: CalendarEvent[];
  onDayClick?: (date: Date) => void;
  /** Hide the built-in month title and navigation. */
  showHeader?: boolean;
  className?: string;
}

export function Calendar({
  selected,
  onSelect,
  month,
  onMonthChange,
  minDate,
  maxDate,
  disabledDate,
  size = "sm",
  events,
  onDayClick,
  showHeader = true,
  className,
}: CalendarProps) {
  const [internalMonth, setInternalMonth] = useState(() => startOfMonth(selected ?? new Date()));
  const viewMonth = startOfMonth(month ?? internalMonth);
  const large = size === "lg";

  function moveMonth(delta: number) {
    const next = addMonths(viewMonth, delta);
    if (month) onMonthChange?.(next);
    else setInternalMonth(next);
  }

  const gridStart = subDays(viewMonth, viewMonth.getDay());
  const days = Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
  const min = minDate ? startOfDay(minDate) : null;
  const max = maxDate ? startOfDay(maxDate) : null;

  return (
    <div className={cn(large ? "w-full" : "w-64", className)}>
      {showHeader && (
        <div className="mb-2 flex items-center justify-between">
          <button
            type="button"
            aria-label="Previous month"
            onClick={() => moveMonth(-1)}
            className="rounded-md p-1.5 text-sm-500 hover:bg-sm-100 dark:text-sm-400 dark:hover:bg-sm-800"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="text-sm font-semibold text-sm-900 dark:text-sm-100">{format(viewMonth, "MMMM yyyy")}</span>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => moveMonth(1)}
            className="rounded-md p-1.5 text-sm-500 hover:bg-sm-100 dark:text-sm-400 dark:hover:bg-sm-800"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      <div
        className={cn(
          "grid grid-cols-7",
          large
            ? "overflow-hidden rounded-lg border-l border-t border-sm-200 dark:border-sm-800"
            : "gap-1"
        )}
      >
        {(large ? WEEKDAYS_LONG : WEEKDAYS_SHORT).map((weekday) => (
          <span
            key={weekday}
            className={cn(
              "flex items-center justify-center",
              large
                ? "h-10 border-b border-r border-sm-200 bg-sm-50 text-xs font-semibold uppercase tracking-wide text-sm-500 dark:border-sm-800 dark:bg-sm-800/50 dark:text-sm-400"
                : "h-8 text-[11px] font-medium text-sm-400"
            )}
          >
            {weekday}
          </span>
        ))}

        {days.map((day) => {
          const outside = !isSameMonth(day, viewMonth);
          const disabled = Boolean(
            (min && isBefore(startOfDay(day), min)) ||
              (max && isAfter(startOfDay(day), max)) ||
              disabledDate?.(day)
          );
          const active = Boolean(selected && isSameDay(day, selected));
          const dayEvents = events?.filter((event) => isSameDay(event.date, day)) ?? [];

          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={disabled}
              aria-label={format(day, "MMMM d, yyyy")}
              aria-pressed={active}
              onClick={() => {
                onSelect?.(day);
                onDayClick?.(day);
              }}
              className={cn(
                large
                  ? "flex min-h-28 w-full flex-col items-start gap-1 border-b border-r border-sm-200 p-1.5 text-left transition-colors hover:bg-sm-50 dark:border-sm-800 dark:hover:bg-sm-800/50"
                  : "flex h-8 w-8 items-center justify-center rounded-md text-sm tabular-nums transition-colors hover:bg-sm-100 dark:hover:bg-sm-800",
                !large && (outside ? "text-sm-300 dark:text-sm-600" : "text-sm-700 dark:text-sm-200"),
                !large && isToday(day) && !active && "ring-1 ring-[var(--acc-1)]",
                !large && active && "bg-[var(--acc-1)] text-white hover:bg-[var(--acc-1)]",
                large && outside && "bg-sm-50/60 dark:bg-sm-950/30",
                large && active && "bg-primary-soft/30 dark:bg-primary-soft/10",
                disabled && "pointer-events-none opacity-40"
              )}
            >
              {large ? (
                <>
                  <span
                    className={cn(
                      "inline-flex h-7 w-7 items-center justify-center rounded-full text-sm tabular-nums",
                      outside ? "text-sm-300 dark:text-sm-600" : "text-sm-700 dark:text-sm-200",
                      isToday(day) && !active && "ring-1 ring-[var(--acc-1)]",
                      active && "bg-[var(--acc-1)] text-white"
                    )}
                  >
                    {format(day, "d")}
                  </span>
                  {dayEvents.slice(0, 2).map((event, index) => (
                    <span
                      key={event.id ?? `${event.title}-${index}`}
                      className={cn(
                        "w-full truncate rounded px-1.5 py-0.5 text-[11px] font-medium",
                        eventChip[event.color ?? "brand"]
                      )}
                    >
                      {event.title}
                    </span>
                  ))}
                  {dayEvents.length > 2 && (
                    <span className="text-[10px] font-medium text-sm-400">+{dayEvents.length - 2} more</span>
                  )}
                </>
              ) : (
                format(day, "d")
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
