import { describe, expect, it, vi } from "vitest";
import "./zod-config";
import { z } from "zod";

describe("CSP-safe Zod configuration", () => {
  it("parses without invoking the Function constructor", () => {
    const functionSpy = vi.spyOn(globalThis, "Function");
    const schema = z.object({ name: z.string() });

    expect(schema.parse({ name: "May" })).toEqual({ name: "May" });
    expect(functionSpy).not.toHaveBeenCalled();
    functionSpy.mockRestore();
  });
});
