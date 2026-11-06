import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Switch } from "./switch";

describe("Switch", () => {
  it("fills with the brand colour when on", () => {
    render(<Switch defaultChecked aria-label="Toggle" />);

    expect(screen.getByRole("switch").className).toContain("data-[state=checked]:bg-[var(--acc-1)]");
  });

  it("supports a named colour and size", () => {
    render(<Switch color="danger" size="lg" aria-label="Toggle" />);

    const sw = screen.getByRole("switch");
    expect(sw.className).toContain("data-[state=checked]:bg-red-500");
    expect(sw.className).toContain("h-7 w-12");
  });

  it("is disabled when requested", () => {
    render(<Switch disabled aria-label="Toggle" />);

    expect(screen.getByRole("switch")).toBeDisabled();
  });
});
