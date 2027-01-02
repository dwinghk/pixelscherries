export const SHOP_TIMEZONE = "Asia/Hong_Kong";

export function intlLocale(locale: string): string {
  return locale === "zh" ? "zh-HK" : "en-GB";
}

function toDate(value: Date | string | number): Date {
  return value instanceof Date ? value : new Date(value);
}

export function formatTime(
  value: Date | string,
  locale: string,
  timeZone: string = SHOP_TIMEZONE
): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).format(toDate(value));
}

export function formatDateTime(
  value: Date | string,
  locale: string,
  timeZone: string = SHOP_TIMEZONE
): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).format(toDate(value));
}

export function formatLongDate(
  value: Date | string,
  locale: string,
  timeZone: string = SHOP_TIMEZONE
): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone,
  }).format(toDate(value));
}

export function formatDateTimeWithYear(
  value: Date | string,
  locale: string,
  timeZone: string = SHOP_TIMEZONE
): string {
  return new Intl.DateTimeFormat(intlLocale(locale), {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  }).format(toDate(value));
}

/** Compact countdown text, e.g. "1h 30m" / "1 小時 30 分". */
export function formatRemaining(ms: number, locale: string): string {
  const totalMinutes = Math.max(0, Math.ceil(ms / 60_000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  const zh = locale === "zh";

  if (hours === 0) return zh ? `${minutes} 分` : `${minutes}m`;
  if (minutes === 0) return zh ? `${hours} 小時` : `${hours}h`;
  return zh ? `${hours} 小時 ${minutes} 分` : `${hours}h ${minutes}m`;
}
