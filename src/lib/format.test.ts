import { describe, expect, it } from "vitest";
import {
  formatDateTimeWithYear,
  formatLongDate,
  formatRemaining,
  formatTime,
  SHOP_TIMEZONE,
} from "./format";

describe("format helpers", () => {
  it("uses Hong Kong as the shop timezone", () => {
    expect(SHOP_TIMEZONE).toBe("Asia/Hong_Kong");
  });

  it("formats a time in the shop timezone", () => {
    expect(formatTime("2026-12-30T06:00:00.000Z", "en")).toBe("14:00");
    expect(formatTime("2026-12-30T16:00:00.000Z", "en")).toBe("00:00");
  });

  it("formats a long date", () => {
    expect(formatLongDate("2026-12-30T06:00:00.000Z", "en")).toContain("2026");
    expect(formatLongDate("2026-12-30T06:00:00.000Z", "zh")).toContain("2026");
  });

  it("includes the year for retained audit and company timestamps", () => {
    expect(formatDateTimeWithYear("2026-12-30T06:00:00.000Z", "en")).toContain("2026");
    expect(formatDateTimeWithYear("2026-12-30T06:00:00.000Z", "en")).toContain("14:00");
    expect(formatDateTimeWithYear("2026-12-30T06:00:00.000Z", "zh")).toContain("2026");
  });

  it("formats remaining time in each language", () => {
    expect(formatRemaining(5_400_000, "en")).toBe("1h 30m");
    expect(formatRemaining(5_400_000, "zh")).toBe("1 小時 30 分");
    expect(formatRemaining(8 * 3_600_000, "en")).toBe("8h");
    expect(formatRemaining(90_000, "en")).toBe("2m");
    expect(formatRemaining(0, "en")).toBe("0m");
  });
});
