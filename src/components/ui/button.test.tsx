import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";

describe("Button", () => {
  it("renders a gradient primary button and handles click", async () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn.className).toContain("bg-brand");
    await userEvent.click(btn);
    expect(onClick).toHaveBeenCalled();
  });
  it("renders variants and sizes", () => {
    const { rerender } = render(<Button variant="outline">X</Button>);
    expect(screen.getByRole("button").className).toContain("border");
    rerender(<Button size="sm">X</Button>);
    expect(screen.getByRole("button").className).toContain("h-8");
  });
});
