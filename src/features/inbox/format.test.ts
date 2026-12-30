import { describe, expect, it } from "vitest";
import {
  formatDayHeading,
  formatListTimestamp,
  formatShortDate,
  isSameShopDay,
  isYesterday,
  shopDayKey,
} from "./format";

const NOW = new Date("2026-12-30T10:00:00Z");

describe("inbox date helpers", () => {
  it("formats list timestamps as time today and short date on other days", () => {
    expect(formatListTimestamp("2026-12-30T06:00:00Z", "en", new Date("2026-12-30T10:00:00Z"))).toBe("14:00");
    expect(formatListTimestamp("2026-12-29T06:00:00Z", "en", new Date("2026-12-30T10:00:00Z"))).toBe("29 Dec");
  });

  it("formats short dates and day headings in both locales", () => {
    expect(formatShortDate("2026-12-29T06:00:00Z", "en")).toBe("29 Dec");
    expect(formatShortDate("2026-12-29T06:00:00Z", "zh")).toBe("12月29日");
    expect(formatDayHeading("2026-12-29T06:00:00Z", "en")).toBe("Tuesday 29 Dec");
  });

  it("computes shop days and yesterday", () => {
    expect(shopDayKey("2026-12-29T16:00:00Z")).toBe("2026-12-30");
    expect(isSameShopDay("2026-12-30T06:00:00Z", "2026-12-30T15:59:00Z")).toBe(true);
    expect(isSameShopDay("2026-12-29T16:00:00Z", "2026-12-30T15:59:00Z")).toBe(true);
    expect(isSameShopDay("2026-12-29T15:59:00Z", "2026-12-30T15:59:00Z")).toBe(false);
    expect(isYesterday("2026-12-29T15:59:00Z", NOW)).toBe(true);
    expect(isYesterday("2026-12-29T16:00:00Z", NOW)).toBe(false);
  });
});
