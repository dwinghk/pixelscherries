import { describe, it, expect } from "vitest";
import { initialColumns, moveIssue } from "./data";

const total = (columns: typeof initialColumns) => columns.reduce((sum, column) => sum + column.issues.length, 0);

describe("moveIssue", () => {
  it("reorders within a column without losing an issue", () => {
    const next = moveIssue(initialColumns, "i1", "i2");

    expect(next.find((column) => column.id === "todo")!.issues.map((issue) => issue.id)).toEqual(["i2", "i1"]);
    expect(total(next)).toBe(total(initialColumns));
  });

  it("moves to the end when dropped on its own column", () => {
    const next = moveIssue(initialColumns, "i1", "todo");

    expect(next.find((column) => column.id === "todo")!.issues.map((issue) => issue.id)).toEqual(["i2", "i1"]);
    expect(total(next)).toBe(total(initialColumns));
  });

  it("moves across columns before the target issue", () => {
    const next = moveIssue(initialColumns, "i1", "i3");

    expect(next.find((column) => column.id === "progress")!.issues.map((issue) => issue.id)).toEqual([
      "i1",
      "i3",
      "i4",
    ]);
    expect(total(next)).toBe(total(initialColumns));
  });

  it("keeps every issue for all drop targets", () => {
    for (const over of ["i2", "todo", "i3", "progress", "dev", "done"]) {
      expect(total(moveIssue(initialColumns, "i1", over))).toBe(total(initialColumns));
    }
  });
});
