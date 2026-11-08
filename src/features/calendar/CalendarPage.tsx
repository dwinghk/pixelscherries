import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  addDays,
  addMonths,
  addWeeks,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  parseISO,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { CalendarDays, ChevronLeft, ChevronRight, Plus, Search, X } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Calendar, type CalendarEvent } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/cn";
import type { ControlTone } from "@/components/ui/tone";

const eventSchema = z
  .object({
    title: z.string().min(1, "Title is required"),
    category: z.string(),
    allDay: z.boolean(),
    startDate: z.string().min(1, "Start date is required"),
    startTime: z.string(),
    endDate: z.string().min(1, "End date is required"),
    endTime: z.string(),
    repeat: z.string(),
    location: z.string().optional(),
    description: z.string().optional(),
  })
  .refine(
    (data) =>
      data.allDay ||
      (Boolean(data.startTime) &&
        Boolean(data.endTime) &&
        new Date(`${data.endDate}T${data.endTime}`) > new Date(`${data.startDate}T${data.startTime}`)),
    { message: "End must be after the start", path: ["endTime"] }
  );
type EventForm = z.infer<typeof eventSchema>;

const categoryTone: Record<string, ControlTone> = {
  Meeting: "brand",
  Personal: "success",
  Deadline: "danger",
  Holiday: "warning",
  Reminder: "info",
};
const categoryOptions = Object.keys(categoryTone);
const repeatOptions = ["Does not repeat", "Daily", "Weekly", "Monthly", "Yearly"];
const teamMembers = ["Alex Morgan", "Sam Lee", "Emily Jecno", "Jason Momoa", "Melissa Smith", "Kamala Hars"];
const selectClass =
  "h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-foreground focus:outline-2 focus:outline-offset-1 focus:outline-focus";

function formDefaults(date = new Date()): EventForm {
  return {
    title: "",
    category: "Meeting",
    allDay: false,
    startDate: format(date, "yyyy-MM-dd"),
    startTime: "09:00",
    endDate: format(date, "yyyy-MM-dd"),
    endTime: "10:00",
    repeat: "Does not repeat",
    location: "",
    description: "",
  };
}

type CalendarView = "month" | "week" | "day" | "list";

const viewOptions: { value: CalendarView; label: string }[] = [
  { value: "month", label: "Month" },
  { value: "week", label: "Week" },
  { value: "day", label: "Day" },
  { value: "list", label: "List" },
];

const today = startOfDay(new Date());

const seedEvents: CalendarEvent[] = [
  { id: "e1", date: today, title: "Team standup", time: "09:00", color: "brand" },
  { id: "e2", date: today, title: "1:1 with Sam", time: "15:00", color: "neutral" },
  { id: "e3", date: addDays(today, 2), title: "Design review", time: "14:00", color: "info" },
  { id: "e4", date: addDays(today, 4), title: "Product launch", color: "success" },
  { id: "e5", date: addDays(today, -3), title: "Sprint retro", time: "16:30", color: "warning" },
  { id: "e6", date: addDays(today, 7), title: "Client check-in", time: "11:00", color: "info" },
];

const eventDot: Record<ControlTone, string> = {
  brand: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
  neutral: "bg-subtle-foreground",
};

function displayTime(time?: string) {
  if (!time) return "All day";
  const [hours, minutes = "00"] = time.split(":");
  const hour = Number(hours);
  if (Number.isNaN(hour)) return time;
  return `${hour % 12 || 12}:${minutes.padStart(2, "0")} ${hour >= 12 ? "PM" : "AM"}`;
}

function hourLabel(hour: number) {
  const suffix = hour >= 12 ? "pm" : "am";
  return `${hour % 12 || 12}:00${suffix}`;
}

const DAY_HOURS = Array.from({ length: 24 }, (_, hour) => hour);
const HOUR_HEIGHT = 40;
const DAY_HEIGHT = DAY_HOURS.length * HOUR_HEIGHT;

const weekBlock: Record<ControlTone, string> = {
  brand: "border-primary bg-primary-soft text-primary-text",
  success: "border-success bg-success-soft text-success-foreground",
  warning: "border-warning bg-warning-soft text-warning-foreground",
  danger: "border-danger bg-danger-soft text-danger-foreground",
  info: "border-info bg-info-soft text-info-foreground",
  neutral: "border-border-strong bg-surface-muted text-foreground",
};

const weekChip: Record<ControlTone, string> = {
  brand: "bg-primary-soft text-primary-text",
  success: "bg-success-soft text-success-foreground",
  warning: "bg-warning-soft text-warning-foreground",
  danger: "bg-danger-soft text-danger-foreground",
  info: "bg-info-soft text-info-foreground",
  neutral: "bg-surface-muted text-foreground",
};

function eventBounds(event: CalendarEvent) {
  if (!event.time) return null;
  const [hours, minutes = "0"] = event.time.split(":");
  const start = Number(hours) * 60 + Number(minutes);
  let end = start + 60;
  if (event.endTime) {
    const [endHours, endMinutes = "0"] = event.endTime.split(":");
    end = Number(endHours) * 60 + Number(endMinutes);
    if (end <= start) end = start + 30;
  }
  end = Math.min(end, 24 * 60);
  return {
    top: (start / 60) * HOUR_HEIGHT,
    height: Math.max(((end - start) / 60) * HOUR_HEIGHT, 22),
  };
}

function eventKey(event: CalendarEvent, index: number) {
  return event.id ?? `${event.title}-${event.date.toISOString()}-${index}`;
}

function groupByDay(events: CalendarEvent[]) {
  const sorted = [...events].sort(
    (a, b) => a.date.getTime() - b.date.getTime() || (a.time ?? "").localeCompare(b.time ?? "")
  );
  const groups = new Map<string, { date: Date; events: CalendarEvent[] }>();
  for (const event of sorted) {
    const key = format(event.date, "yyyy-MM-dd");
    const group = groups.get(key);
    if (group) group.events.push(event);
    else groups.set(key, { date: event.date, events: [event] });
  }
  return [...groups.values()];
}

function displayRange(event: CalendarEvent) {
  if (!event.time) return "All day";
  if (!event.endTime) return displayTime(event.time);
  return `${displayTime(event.time)} – ${displayTime(event.endTime)}`;
}

function EventRow({ event }: { event: CalendarEvent }) {
  const meta = [event.location, event.repeat && event.repeat !== "Does not repeat" ? event.repeat : null]
    .filter(Boolean)
    .join(" · ");

  return (
    <div className="flex items-center gap-3 rounded-lg border border-border bg-surface-subtle px-3 py-2.5">
      <span className={cn("size-2.5 shrink-0 rounded-full", eventDot[event.color ?? "brand"])} />
      <span dir="ltr" className="w-28 shrink-0 whitespace-nowrap text-xs tabular-nums text-subtle-foreground">{displayRange(event)}</span>
      <div className="min-w-0">
        <p dir="auto" className="truncate text-sm font-medium text-foreground">{event.title}</p>
        {meta && <p className="truncate ui-micro text-subtle-foreground">{meta}</p>}
      </div>
    </div>
  );
}

function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="flex flex-col items-center gap-2 px-6 py-16 text-center">
      <CalendarDays className="size-8 text-subtle-foreground" />
      <p className="text-sm font-medium text-foreground">{title}</p>
      <p className="text-xs text-subtle-foreground">{hint}</p>
    </div>
  );
}

export default function CalendarPage() {
  const [cursor, setCursor] = useState(() => startOfDay(new Date()));
  const [view, setView] = useState<CalendarView>(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches ? "list" : "month"
  );
  const [query, setQuery] = useState("");
  const [events, setEvents] = useState<CalendarEvent[]>(seedEvents);
  const [attendees, setAttendees] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<EventForm>({
    resolver: zodResolver(eventSchema),
    defaultValues: formDefaults(),
  });
  const allDay = watch("allDay");

  const monthStart = startOfMonth(cursor);
  const weekStart = startOfWeek(cursor);
  const weekDays = Array.from({ length: 7 }, (_, index) => addDays(weekStart, index));

  const search = query.trim().toLowerCase();
  const matchingEvents = useMemo(
    () => (search ? events.filter((event) => event.title.toLowerCase().includes(search)) : events),
    [events, search]
  );

  const listGroups = useMemo(
    () => groupByDay(matchingEvents.filter((event) => isSameMonth(event.date, monthStart))),
    [matchingEvents, monthStart]
  );

  const weekKey = format(weekStart, "yyyy-MM-dd");
  const weekScrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (view === "week" && weekScrollRef.current) {
      weekScrollRef.current.scrollTop = 6 * HOUR_HEIGHT;
    }
  }, [view, weekKey]);

  const dayEvents = useMemo(
    () =>
      matchingEvents
        .filter((event) => isSameDay(event.date, cursor))
        .sort((a, b) => (a.time ?? "").localeCompare(b.time ?? "")),
    [matchingEvents, cursor]
  );
  const dayAllDay = dayEvents.filter((event) => !event.time);
  const dayTimed = dayEvents.filter((event) => event.time);

  const periodLabel =
    view === "week"
      ? `${format(weekStart, "MMM d")} – ${format(addDays(weekStart, 6), "MMM d, yyyy")}`
      : view === "day"
        ? format(cursor, "EEEE, MMM d, yyyy")
        : format(cursor, "MMMM yyyy");
  const periodUnit = view === "week" ? "week" : view === "day" ? "day" : "month";
  const now = new Date();
  const nowTop = (now.getHours() + now.getMinutes() / 60) * HOUR_HEIGHT;
  const showNow = weekDays.some((day) => isToday(day));

  function shiftPeriod(delta: number) {
    if (view === "week") setCursor((current) => addWeeks(current, delta));
    else if (view === "day") setCursor((current) => addDays(current, delta));
    else setCursor((current) => addMonths(current, delta));
  }

  function goToToday() {
    setCursor(startOfDay(new Date()));
  }

  function openFor(day: Date) {
    reset(formDefaults(day));
    setAttendees([]);
    setOpen(true);
  }

  function toggleAttendee(name: string) {
    setAttendees((prev) => (prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]));
  }

  function onSubmit(data: EventForm) {
    const startDate = parseISO(data.startDate);
    setEvents((prev) => [
      ...prev,
      {
        id: `e${Date.now()}`,
        date: startDate,
        title: data.title.trim(),
        time: data.allDay ? undefined : data.startTime || undefined,
        endTime: data.allDay ? undefined : data.endTime || undefined,
        allDay: data.allDay,
        category: data.category,
        color: categoryTone[data.category] ?? "brand",
        location: data.location?.trim() || undefined,
        description: data.description?.trim() || undefined,
        repeat: data.repeat,
        attendees: attendees.length > 0 ? attendees : undefined,
      },
    ]);
    setCursor(startDate);
    setOpen(false);
    reset();
    setAttendees([]);
  }

  return (
    <div>
      <PageHeader title="Calendar" description="Plan your month and keep every event in one place" />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" aria-label={`Previous ${periodUnit}`} onClick={() => shiftPeriod(-1)}>
            <ChevronLeft className="size-4 rtl:rotate-180" />
          </Button>
          <Button variant="outline" className="px-3" onClick={goToToday}>
            Today
          </Button>
          <Button variant="outline" size="icon" aria-label={`Next ${periodUnit}`} onClick={() => shiftPeriod(1)}>
            <ChevronRight className="size-4 rtl:rotate-180" />
          </Button>
        </div>

        <h2 className="ms-1 text-base font-semibold whitespace-nowrap text-foreground">{periodLabel}</h2>

        <div className="flex w-full flex-wrap items-center gap-2 sm:ms-auto sm:w-auto">
          <div className="relative order-1 min-w-0 flex-1 basis-full sm:order-2 sm:w-56 sm:flex-none sm:basis-auto">
            <Search className="pointer-events-none absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-subtle-foreground" />
            <Input
              aria-label="Search events"
              placeholder="Search events"
              className="ps-8 pe-8"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute end-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-subtle-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          <div
            className="order-2 inline-flex h-10 shrink-0 items-center gap-1 rounded-lg border border-border bg-surface p-1 sm:order-1"
            role="group"
            aria-label="Calendar view"
          >
            {viewOptions.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={view === option.value}
                onClick={() => setView(option.value)}
                className={cn(
                  "rounded-md px-2 py-1.5 text-sm font-medium transition-colors",
                  view === option.value
                    ? "bg-primary text-primary-foreground shadow-card"
                    : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>

          <Button
            className="order-3 ms-auto shrink-0"
            onClick={() => openFor(view === "day" || view === "week" ? cursor : new Date())}
          >
            <Plus className="size-4" /> Add event
          </Button>
        </div>
      </div>

      {view === "month" && (
        <Card>
          <CardContent className="p-3 sm:p-4">
            <div className="overflow-x-auto">
              <Calendar
                size="lg"
                showHeader={false}
                month={monthStart}
                onMonthChange={setCursor}
                events={matchingEvents}
                onDayClick={openFor}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {view === "week" && (
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <div className="min-w-[720px]">
                <div className="grid grid-cols-[64px_repeat(7,minmax(0,1fr))] border-b border-border">
                  <div />
                  {weekDays.map((day) => (
                    <button
                      key={format(day, "yyyy-MM-dd")}
                      type="button"
                      aria-label={`Open ${format(day, "MMMM d, yyyy")}`}
                      onClick={() => {
                        setCursor(day);
                        setView("day");
                      }}
                      className={cn(
                        "flex h-10 items-center justify-center gap-1 border-s border-border ui-micro font-semibold uppercase tracking-wide text-muted-foreground transition-colors hover:bg-surface-subtle",
                        isToday(day) && "bg-primary-soft/40 text-primary-text"
                      )}
                    >
                      {format(day, "EEE")} {format(day, "M/d")}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-[64px_repeat(7,minmax(0,1fr))] border-b border-border">
                  <div className="flex items-start justify-end pe-2 pt-1 ui-micro text-subtle-foreground">all-day</div>
                  {weekDays.map((day) => {
                    const allDayEvents = matchingEvents.filter(
                      (event) => !event.time && isSameDay(event.date, day)
                    );
                    return (
                      <div
                        key={format(day, "yyyy-MM-dd")}
                        className={cn(
                          "min-h-8 border-s border-border px-1 py-0.5",
                          isToday(day) && "bg-primary-soft/20"
                        )}
                      >
                        <div className="flex flex-col gap-0.5">
                          {allDayEvents.map((event, index) => (
                            <div
                              key={eventKey(event, index)}
                              className={cn(
                                "truncate rounded px-1.5 py-0.5 ui-micro font-medium",
                                weekChip[event.color ?? "brand"]
                              )}
                              dir="auto"
                            >
                              {event.title}
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div ref={weekScrollRef} className="max-h-[600px] overflow-y-auto">
                  <div className="relative" style={{ height: DAY_HEIGHT }}>
                    <div className="grid h-full grid-cols-[64px_repeat(7,minmax(0,1fr))]">
                      <div className="relative">
                        {DAY_HOURS.map((hour) => (
                          <span
                            key={hour}
                            className="absolute end-2 text-xs tabular-nums text-subtle-foreground"
                            style={{ top: hour * HOUR_HEIGHT + 2 }}
                          >
                            {hourLabel(hour)}
                          </span>
                        ))}
                        {showNow && (
                          <div
                            className="pointer-events-none absolute inset-x-0 z-10 border-t-2 border-danger"
                            style={{ top: nowTop }}
                          >
                            <span className="absolute -start-1 -top-1 size-2 rounded-full bg-danger" />
                          </div>
                        )}
                      </div>

                      {weekDays.map((day) => {
                        const timed = matchingEvents
                          .filter((event) => event.time && isSameDay(event.date, day))
                          .sort((a, b) => (a.time ?? "").localeCompare(b.time ?? ""));

                        return (
                          <div
                            key={format(day, "yyyy-MM-dd")}
                            className={cn(
                              "relative border-s border-border",
                              isToday(day) && "bg-primary-soft/15"
                            )}
                          >
                            {DAY_HOURS.map((hour) => (
                              <div
                                key={hour}
                                className="pointer-events-none absolute inset-x-0 border-t border-border"
                                style={{ top: hour * HOUR_HEIGHT }}
                              />
                            ))}

                            {showNow && (
                              <div
                                className="pointer-events-none absolute inset-x-0 z-0 border-t-2 border-danger"
                                style={{ top: nowTop }}
                              />
                            )}

                            {timed.map((event, index) => {
                              const bounds = eventBounds(event);
                              if (!bounds) return null;
                              return (
                                <div
                                  key={eventKey(event, index)}
                                  className={cn(
                                    "absolute start-1 end-1 z-20 overflow-hidden rounded border-s-2 px-1 py-0.5",
                                    weekBlock[event.color ?? "brand"]
                                  )}
                                  style={{ top: bounds.top, height: bounds.height }}
                                  title={`${event.title} · ${displayRange(event)}`}
                                >
                                  <p dir="ltr" className="truncate ui-micro leading-3 opacity-80">
                                    {displayRange(event)}
                                  </p>
                                  <p dir="auto" className="truncate ui-micro font-medium leading-4">{event.title}</p>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {view === "day" && (
        <Card>
          <CardContent className="p-0">
            {search && dayEvents.length === 0 && (
              <p className="border-b border-border px-4 py-2 text-xs text-subtle-foreground">
                No events match your search.
              </p>
            )}

            <div className="grid grid-cols-[64px_1fr] gap-3 border-b border-border bg-surface-subtle px-3 py-2">
              <div />
              <div className="text-center ui-micro font-semibold uppercase tracking-wide text-subtle-foreground">
                {format(cursor, "EEEE")}
              </div>
            </div>

            <div className="px-3 py-1">
              <div className="grid grid-cols-[64px_1fr] gap-3">
                <span className="py-2 text-end ui-micro tabular-nums text-subtle-foreground">all-day</span>
                <div className="min-h-8 border-t border-border py-1">
                  {dayAllDay.map((event, index) => (
                    <EventRow key={eventKey(event, index)} event={event} />
                  ))}
                </div>
              </div>

              {DAY_HOURS.map((hour) => {
                const hourEvents = dayTimed.filter((event) => Number(event.time!.slice(0, 2)) === hour);
                return (
                  <div key={hour} className="grid grid-cols-[64px_1fr] gap-3">
                    <span className="py-1.5 text-end text-xs tabular-nums text-subtle-foreground">{hourLabel(hour)}</span>
                    <div className="min-h-8 border-t border-border py-1">
                      {hourEvents.map((event, index) => (
                        <EventRow key={eventKey(event, index)} event={event} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {view === "list" && (
        <Card>
          <CardContent className="p-0">
            {listGroups.length > 0 ? (
              <div className="divide-y divide-border">
                {listGroups.map((group) => (
                  <section
                    key={format(group.date, "yyyy-MM-dd")}
                    className="grid gap-3 px-4 py-4 sm:grid-cols-[168px_minmax(0,1fr)] sm:gap-6 sm:px-5"
                  >
                    <div>
                      <p
                        className={cn(
                          "text-sm font-semibold",
                          isToday(group.date) ? "text-primary-text" : "text-foreground"
                        )}
                      >
                        {isToday(group.date) ? "Today" : format(group.date, "EEEE")}
                      </p>
                      <p className="mt-0.5 text-xs text-subtle-foreground">{format(group.date, "MMMM d, yyyy")}</p>
                    </div>

                    <div className="flex flex-col gap-2">
                      {group.events.map((event, index) => (
                        <EventRow key={eventKey(event, index)} event={event} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>
            ) : (
              <EmptyState
                title={search ? "No events match your search" : `No events in ${format(monthStart, "MMMM")}`}
                hint={search ? "Try a different title." : "Pick a day on the month view to add one."}
              />
            )}
          </CardContent>
        </Card>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl">
          <DialogTitle className="text-base font-semibold">Create event</DialogTitle>
          <DialogDescription className="sr-only">Schedule a new event.</DialogDescription>
          <form className="mt-4 flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)} noValidate>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="event-title" className="text-sm font-medium text-muted-foreground">
                Title
              </label>
              <Input
                id="event-title"
                placeholder="Event title"
                aria-invalid={errors.title ? true : undefined}
                aria-describedby={errors.title ? "event-title-error" : undefined}
                {...register("title")}
              />
              {errors.title && (
                <p id="event-title-error" role="alert" className="text-xs text-danger-foreground">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="event-category" className="text-sm font-medium text-muted-foreground">
                  Category
                </label>
                <select id="event-category" className={selectClass} {...register("category")}>
                  {categoryOptions.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <label className="flex h-10 items-center gap-2 text-sm font-medium text-muted-foreground">
                <input
                  type="checkbox"
                  className="size-4 rounded border-border-strong accent-primary focus:outline-2 focus:outline-offset-2 focus:outline-focus"
                  {...register("allDay")}
                />
                All day
              </label>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-muted-foreground">Starts</span>
                <div className="flex gap-2">
                  <Input
                    aria-label="Start date"
                    type="date"
                    className="min-w-0 flex-1"
                    aria-invalid={errors.startDate ? true : undefined}
                    {...register("startDate")}
                  />
                  <Input
                    aria-label="Start time"
                    type="time"
                    className="w-36 shrink-0"
                    disabled={allDay}
                    {...register("startTime")}
                  />
                </div>
                {errors.startDate && (
                  <p role="alert" className="text-xs text-danger-foreground">
                    {errors.startDate.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-muted-foreground">Ends</span>
                <div className="flex gap-2">
                  <Input
                    aria-label="End date"
                    type="date"
                    className="min-w-0 flex-1"
                    aria-invalid={errors.endDate ? true : undefined}
                    {...register("endDate")}
                  />
                  <Input
                    aria-label="End time"
                    type="time"
                    className="w-36 shrink-0"
                    disabled={allDay}
                    aria-invalid={errors.endTime ? true : undefined}
                    {...register("endTime")}
                  />
                </div>
                {errors.endDate && (
                  <p role="alert" className="text-xs text-danger-foreground">
                    {errors.endDate.message}
                  </p>
                )}
                {errors.endTime && (
                  <p role="alert" className="text-xs text-danger-foreground">
                    {errors.endTime.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="event-repeat" className="text-sm font-medium text-muted-foreground">
                Repeat
              </label>
              <select id="event-repeat" className={selectClass} {...register("repeat")}>
                {repeatOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="event-location" className="text-sm font-medium text-muted-foreground">
                Location
              </label>
              <Input id="event-location" placeholder="Add a location" {...register("location")} />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="event-description" className="text-sm font-medium text-muted-foreground">
                Description
              </label>
              <Textarea
                id="event-description"
                rows={3}
                placeholder="Add notes or an agenda"
                {...register("description")}
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-muted-foreground">Attendees</span>
              <div className="flex flex-wrap gap-2">
                {teamMembers.map((name) => {
                  const selected = attendees.includes(name);
                  return (
                    <button
                      key={name}
                      type="button"
                      aria-pressed={selected}
                      aria-label={`${selected ? "Remove" : "Add"} ${name}`}
                      onClick={() => toggleAttendee(name)}
                      className={cn(
                        "rounded-full p-0.5 transition-all",
                        selected
                          ? "ring-2 ring-primary ring-offset-2 ring-offset-white"
                          : "opacity-60 hover:opacity-100"
                      )}
                    >
                      <Avatar name={name} size="sm" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-2 flex justify-end gap-2 border-t border-border pt-4">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
