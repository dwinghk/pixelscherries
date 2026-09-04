import { describe, it, expect } from "vitest";
import { toCsv } from "./csv";

describe("toCsv", () => {
  it("quotes fields with commas/quotes and escapes quotes", () => {
    const csv = toCsv([
      { name: "Ada", note: "hi, there" },
      { name: 'O"Brien', note: "ok" },
    ]);
    expect(csv).toContain('Ada,"hi, there"');
    expect(csv).toContain('"O""Brien",ok');
  });
  it("includes a UTF-8 BOM", () => {
    expect(toCsv([{ a: 1 }]).charCodeAt(0)).toBe(0xfeff);
  });
});
