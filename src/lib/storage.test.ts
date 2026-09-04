import { describe, it, expect, beforeEach } from "vitest";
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
