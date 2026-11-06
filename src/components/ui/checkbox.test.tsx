import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  it("renders unchecked by default", () => {
    render(<Checkbox aria-label="Accept" />);

    expect(screen.getByRole("checkbox", { name: "Accept" })).toHaveAttribute("data-state", "unchecked");
  });

  it("fills with the brand colour when checked", () => {
    render(<Checkbox defaultChecked aria-label="Accept" />);

    expect(screen.getByRole("checkbox").className).toContain("data-[state=checked]:bg-[var(--acc-1)]");
  });

  it("fills with a named colour when checked", () => {
    render(<Checkbox defaultChecked color="success" aria-label="Accept" />);

    expect(screen.getByRole("checkbox").className).toContain("data-[state=checked]:bg-green-500");
  });

  it("supports sizes", () => {
    render(<Checkbox size="lg" aria-label="Accept" />);

    expect(screen.getByRole("checkbox").className).toContain("h-5 w-5");
  });

  it("exposes the indeterminate state with a minus glyph", () => {
    const { container } = render(<Checkbox checked="indeterminate" aria-label="Partial" />);

    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-checked", "mixed");
    expect(screen.getByRole("checkbox").className).toContain("data-[state=indeterminate]:bg-[var(--acc-1)]");
    expect(container.querySelector(".lucide-minus")).toBeTruthy();
  });

  it("is disabled when requested", () => {
    render(<Checkbox disabled aria-label="Accept" />);

    expect(screen.getByRole("checkbox")).toBeDisabled();
  });
});
