import { SHOP_TIMEZONE, formatTime, intlLocale } from "@/lib/format";

function toDate(value: Date | string): Date {
  return value instanceof Date ? value : new Date(value);
}

function shopDateParts(value: Date | string): { year: string; month: string; day: string } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SHOP_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(toDate(value));
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return { year: pick("year"), month: pick("month"), day: pick("day") };
}

export function shopDayKey(value: Date | string): string {
  const { year, month, day } = shopDateParts(value);
  return `${year}-${month}-${day}`;
}

export function isSameShopDay(a: Date | string, b: Date | string): boolean {
  return shopDayKey(a) === shopDayKey(b);
}

function shiftShopDay(value: Date | string, offsetDays: number): string {
  const { year, month, day } = shopDateParts(value);
  const shifted = new Date(Date.UTC(Number(year), Number(month) - 1, Number(day) + offsetDays));
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: SHOP_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(shifted);
}

export function isYesterday(value: Date | string, now: Date): boolean {
  return shopDayKey(value) === shiftShopDay(now, -1);
}

export function formatShortDate(value: Date | string, locale: string): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    day: "numeric",
    month: "short",
    timeZone: SHOP_TIMEZONE,
  }).format(toDate(value));
}

export function formatDayHeading(value: Date | string, locale: string): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: "long",
    day: "numeric",
    month: "short",
    timeZone: SHOP_TIMEZONE,
  }).format(toDate(value));
}

export function formatListTimestamp(
  value: Date | string,
  locale: string,
  now: Date = new Date()
): string {
  return isSameShopDay(value, now)
    ? formatTime(value, locale)
    : formatShortDate(value, locale);
}
