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
  brand: "bg-primary-soft text-primary-text",
  success: "bg-success-soft text-success-foreground",
  warning: "bg-warning-soft text-warning-foreground",
  danger: "bg-danger-soft text-danger-foreground",
  info: "bg-info-soft text-info-foreground",
  neutral: "bg-surface-muted text-muted-foreground",
};

const eventDot: Record<ControlTone, string> = {
  brand: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
  neutral: "bg-subtle-foreground",
};

export interface CalendarEvent {
  id?: string;
  date: Date;
  title: string;
  /** Optional display time, e.g. "09:00". */
  time?: string;
  endTime?: string;
  allDay?: boolean;
  category?: string;
  location?: string;
  description?: string;
  repeat?: string;
  attendees?: string[];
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
            className="rounded-md p-1.5 text-muted-foreground hover:bg-surface-muted"
          >
            <ChevronLeft className="size-4 rtl:rotate-180" />
          </button>
          <span className="text-sm font-semibold text-foreground">{format(viewMonth, "MMMM yyyy")}</span>
          <button
            type="button"
            aria-label="Next month"
            onClick={() => moveMonth(1)}
            className="rounded-md p-1.5 text-muted-foreground hover:bg-surface-muted"
          >
            <ChevronRight className="size-4 rtl:rotate-180" />
          </button>
        </div>
      )}

      <div
        className={cn(
          "grid grid-cols-7",
          large
            ? "overflow-hidden rounded-lg border-s border-t border-border"
            : "gap-1"
        )}
      >
        {(large ? WEEKDAYS_LONG : WEEKDAYS_SHORT).map((weekday) => (
          <span
            key={weekday}
            className={cn(
              "flex items-center justify-center",
              large
                ? "h-10 border-b border-e border-border bg-surface-subtle text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                : "h-8 ui-micro font-medium text-subtle-foreground"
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
                  ? "flex min-h-[76px] w-full flex-col items-start gap-1 border-b border-e border-border p-1 text-start transition-colors hover:bg-surface-subtle sm:min-h-28 sm:p-1.5"
                  : "flex size-8 items-center justify-center rounded-md text-sm tabular-nums transition-colors hover:bg-surface-muted",
                !large && (outside ? "text-subtle-foreground" : "text-foreground"),
                !large && isToday(day) && !active && "ring-1 ring-primary",
                !large && active && "bg-primary text-primary-foreground hover:bg-primary",
                large && outside && "bg-surface-subtle/60",
                large && active && "bg-primary-soft/30",
                disabled && "pointer-events-none opacity-40"
              )}
            >
              {large ? (
                <>
                  <span
                    className={cn(
                      "inline-flex size-7 items-center justify-center rounded-full text-sm tabular-nums",
                      outside ? "text-subtle-foreground" : "text-foreground",
                      isToday(day) && !active && "ring-1 ring-primary",
                      active && "bg-primary text-primary-foreground"
                    )}
                  >
                    {format(day, "d")}
                  </span>
                  {dayEvents.slice(0, 2).map((event, index) => (
                    <span
                      key={event.id ?? `${event.title}-${index}`}
                      dir="auto"
                      className={cn(
                        "hidden w-full truncate rounded px-1.5 py-0.5 ui-micro font-medium sm:block",
                        eventChip[event.color ?? "brand"]
                      )}
                    >
                      {event.title}
                    </span>
                  ))}
                  {dayEvents.length > 2 && (
                    <span className="hidden ui-micro font-medium text-subtle-foreground sm:inline">
                      +{dayEvents.length - 2} more
                    </span>
                  )}
                  <span className="mt-auto flex flex-wrap gap-1 pt-1 sm:hidden">
                    {dayEvents.slice(0, 4).map((event, index) => (
                      <span
                        key={event.id ?? `${event.title}-dot-${index}`}
                        className={cn("size-1.5 rounded-full", eventDot[event.color ?? "brand"])}
                      />
                    ))}
                  </span>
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
