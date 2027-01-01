import { describe, it, expect, beforeEach } from "vitest";
import { z } from "zod";
import { storage } from "./storage";

beforeEach(() => localStorage.clear());

describe("storage", () => {
  it("get returns null when key missing", () => {
    expect(storage.get("nope")).toBeNull();
  });
  it("set then get round-trips JSON", () => {
    storage.set("k", { a: 1 });
    expect(storage.get("k")).toEqual({ a: 1 });
  });
  it("remove deletes the key", () => {
    storage.set("k", 1);
    storage.remove("k");
    expect(storage.get("k")).toBeNull();
  });
  it("returns fallback when parse fails", () => {
    localStorage.setItem("bad", "{oops");
    expect(storage.get("bad", "fb")).toBe("fb");
  });
});

describe("storage.getValidated", () => {
  const schema = z.object({ name: z.string() });

  it("returns a parsed value when the schema matches", () => {
    storage.set("person", { name: "May" });
    expect(storage.getValidated("person", schema, { name: "fallback" })).toEqual({ name: "May" });
  });

  it("returns the fallback for malformed JSON and wrong types", () => {
    localStorage.setItem("com-dash:person", "{oops");
    expect(storage.getValidated("person", schema, { name: "fallback" })).toEqual({ name: "fallback" });

    storage.set("person", { name: 42 });
    expect(storage.getValidated("person", schema, { name: "fallback" })).toEqual({ name: "fallback" });
  });

  it("returns the fallback for an invalid enum value", () => {
    storage.set("theme", "neon");
    expect(storage.getValidated("theme", z.enum(["light", "dark"]), "light")).toBe("light");
  });

  it("strips unknown object keys", () => {
    localStorage.setItem("com-dash:person", JSON.stringify({ name: "May", isAdmin: true }));
    expect(storage.getValidated("person", schema, { name: "fallback" })).toEqual({ name: "May" });
  });
});
