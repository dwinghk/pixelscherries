import { describe, it, expect } from "vitest";
import { cn } from "./cn";

describe("cn", () => {
  it("merges tailwind classes and drops duplicates", () => {
    expect(cn("p-2", "p-3", "font-bold")).toBe("p-3 font-bold");
  });
  it("handles conditional and falsy values", () => {
    expect(cn("a", false, null, undefined, "b")).toBe("a b");
  });
});
