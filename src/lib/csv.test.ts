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

  it("neutralizes spreadsheet formula injection", () => {
    const csv = toCsv([
      { name: "=cmd|' /C calc'!A0", note: "+1+1" },
      { name: "-2+3+cmd|'/C calc'!A0", note: "@SUM(A1:A2)" },
    ]);
    expect(csv).toContain("'=cmd|' /C calc'!A0");
    expect(csv).toContain("'+1+1");
    expect(csv).toContain("'-2+3+cmd|'/C calc'!A0");
    expect(csv).toContain("'@SUM(A1:A2)");
  });

  it("keeps ordinary negative numbers numeric", () => {
    expect(toCsv([{ delta: -0.4 }])).toContain("delta\n-0.4");
  });
});
