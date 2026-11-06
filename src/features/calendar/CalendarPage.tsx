import { useState } from "react";
import { addDays, addMonths, format, parseISO, startOfDay, startOfMonth } from "date-fns";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import { Calendar, type CalendarEvent } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const today = startOfDay(new Date());

const seedEvents: CalendarEvent[] = [
  { id: "e1", date: today, title: "Team standup", color: "brand" },
  { id: "e2", date: addDays(today, 2), title: "Design review", color: "info" },
  { id: "e3", date: addDays(today, 4), title: "Product launch", color: "success" },
  { id: "e4", date: addDays(today, -3), title: "Sprint retro", color: "warning" },
];

export default function CalendarPage() {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [events, setEvents] = useState<CalendarEvent[]>(seedEvents);
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState<Date | null>(null);
  const [title, setTitle] = useState("");

  function openFor(day: Date) {
    setDate(day);
    setTitle("");
    setOpen(true);
  }

  return (
    <div>
      <PageHeader title="Calendar" description="Plan and track events on a monthly calendar" />

      <Card>
        <CardContent className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Previous month"
              onClick={() => setMonth(addMonths(month, -1))}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              aria-label="Next month"
              onClick={() => setMonth(addMonths(month, 1))}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <h2 className="flex-1 text-center text-base font-semibold text-sm-900 dark:text-sm-100">
              {format(month, "MMMM yyyy")}
            </h2>
            <Button onClick={() => openFor(new Date())}>
              <Plus className="h-4 w-4" /> Add event
            </Button>
          </div>

          <Calendar
            size="lg"
            showHeader={false}
            month={month}
            onMonthChange={setMonth}
            events={events}
            onDayClick={openFor}
          />
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle className="text-base font-semibold">Add event</DialogTitle>
          <DialogDescription className="mt-1 text-sm text-sm-500 dark:text-sm-400">
            Choose a title and date for the new event.
          </DialogDescription>
          <form
            className="mt-4 flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const value = title.trim();
              if (!value || !date) return;
              setEvents((prev) => [...prev, { id: `e${Date.now()}`, date, title: value, color: "brand" }]);
              setOpen(false);
            }}
          >
            <div className="flex flex-col gap-1.5">
              <label htmlFor="event-title" className="text-sm font-medium text-sm-600 dark:text-sm-300">
                Title
              </label>
              <Input
                id="event-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="Event title"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label htmlFor="event-date" className="text-sm font-medium text-sm-600 dark:text-sm-300">
                Date
              </label>
              <Input
                id="event-date"
                type="date"
                value={date ? format(date, "yyyy-MM-dd") : ""}
                onChange={(e) => setDate(e.target.value ? parseISO(e.target.value) : null)}
                required
              />
            </div>
            <div className="mt-2 flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">Save event</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
