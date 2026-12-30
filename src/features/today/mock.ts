import { SHOP_TIMEZONE } from "@/lib/format";
import type { User } from "@/features/auth/types";

export type ScheduleStatus = "confirmed" | "completed";

export interface ScheduleEntry {
  id: string;
  startAt: string;
  clientName: string;
  serviceName: string;
  staffName: string;
  staffId: string;
  status: ScheduleStatus;
  conversationId: string;
}

export interface PendingEntry {
  id: string;
  startAt: string;
  expiresAt: string;
  clientName: string;
  serviceName: string;
  staffName: string;
  staffId: string;
  createdByStaffId: string;
}

export type ActivityKind = "bookingConfirmed" | "messageReceived" | "bookingDeclined" | "bookingExpired";

export interface ActivityEntry {
  id: string;
  at: string;
  kind: ActivityKind;
  client: string;
  /** Present for booking lifecycle events. */
  date?: string;
}

export interface TodaySummary {
  appointments: ScheduleEntry[];
  waiting: PendingEntry[];
  activities: ActivityEntry[];
  appointmentCount: number;
  awaitingCount: number;
  unreadInbox: number;
  expiringSoonCount: number;
}

const STAFF_MEI = "staff_mei";

function shopCalendarDate(now: Date): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SHOP_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? "0");
  return { year: pick("year"), month: pick("month"), day: pick("day") };
}

/** Builds a UTC instant for a wall-clock time in the shop timezone (Hong Kong is UTC+8, no DST). */
function shopTime(now: Date, hour: number, minute = 0): Date {
  const { year, month, day } = shopCalendarDate(now);
  return new Date(Date.UTC(year, month - 1, day, hour - 8, minute));
}

export function buildTodaySummary(user: User, now: Date = new Date()): TodaySummary {
  const isStaff = user.role === "staff";
  const ownStaffId = user.staffId;

  const allAppointments: ScheduleEntry[] = [
    {
      id: "apt_anna",
      startAt: shopTime(now, 10, 0).toISOString(),
      clientName: "Anna Lee",
      serviceName: "60-min Deep Tissue",
      staffName: "Mei Chan",
      staffId: STAFF_MEI,
      status: "confirmed",
      conversationId: "conv_anna",
    },
    {
      id: "apt_chris",
      startAt: shopTime(now, 11, 30).toISOString(),
      clientName: "Chris Wong",
      serviceName: "90-min Aromatherapy",
      staffName: "Mei Chan",
      staffId: STAFF_MEI,
      status: "completed",
      conversationId: "conv_chris",
    },
    {
      id: "apt_ben",
      startAt: shopTime(now, 14, 0).toISOString(),
      clientName: "Ben Chan",
      serviceName: "60-min Swedish",
      staffName: "Ken Ng",
      staffId: "staff_ken",
      status: "confirmed",
      conversationId: "conv_ben",
    },
  ];

  const allWaiting: PendingEntry[] = [
    {
      id: "link_diana",
      startAt: shopTime(now, 16, 0).toISOString(),
      expiresAt: new Date(now.getTime() + 90 * 60_000).toISOString(),
      clientName: "Diana Ho",
      serviceName: "60-min Swedish",
      staffName: "Mei Chan",
      staffId: STAFF_MEI,
      createdByStaffId: STAFF_MEI,
    },
    {
      id: "link_ethan",
      startAt: shopTime(now, 17, 30).toISOString(),
      expiresAt: new Date(now.getTime() + 8 * 60 * 60_000).toISOString(),
      clientName: "Ethan Lam",
      serviceName: "90-min Aromatherapy",
      staffName: "Ken Ng",
      staffId: "staff_ken",
      createdByStaffId: "staff_ken",
    },
  ];

  const appointments = isStaff
    ? allAppointments.filter((entry) => entry.staffId === ownStaffId)
    : allAppointments;
  const waiting = isStaff
    ? allWaiting.filter((entry) => entry.createdByStaffId === ownStaffId)
    : allWaiting;

  const activities: ActivityEntry[] = [
    {
      id: "act_confirmed",
      at: new Date(now.getTime() - 12 * 60_000).toISOString(),
      kind: "bookingConfirmed",
      client: "Anna Lee",
      date: shopTime(now, 10, 0).toISOString(),
    },
    {
      id: "act_message",
      at: new Date(now.getTime() - 20 * 60_000).toISOString(),
      kind: "messageReceived",
      client: "Ben Chan",
    },
    {
      id: "act_declined",
      at: new Date(now.getTime() - 35 * 60_000).toISOString(),
      kind: "bookingDeclined",
      client: "Chris Wong",
      date: shopTime(now, 11, 30).toISOString(),
    },
  ];

  const expiringSoonCount = waiting.filter(
    (entry) => new Date(entry.expiresAt).getTime() - now.getTime() <= 2 * 60 * 60_000
  ).length;

  return {
    appointments,
    waiting,
    activities,
    appointmentCount: appointments.length,
    awaitingCount: waiting.length,
    unreadInbox: isStaff ? 2 : 4,
    expiringSoonCount,
  };
}
