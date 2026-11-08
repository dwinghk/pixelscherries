import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Alert } from "./alert";

describe("Alert", () => {
  it("defaults to a soft info alert with a rounded corner", () => {
    render(<Alert>Heads up</Alert>);

    const el = screen.getByText("Heads up");
    expect(el.className).toContain("bg-info-soft");
    expect(el.className).toContain("rounded-lg");
  });

  it("renders a solid appearance with white text", () => {
    render(<Alert appearance="solid" variant="success">Saved</Alert>);

    const el = screen.getByText("Saved");
    expect(el.className).toContain("bg-success");
    expect(el.className).toContain("text-success-contrast");
  });

  it("renders an outline appearance with a colored border", () => {
    render(<Alert appearance="outline" variant="danger">Failed</Alert>);

    const el = screen.getByText("Failed");
    expect(el.className).toContain("border-danger");
    expect(el.className).toContain("bg-transparent");
  });

  it("renders a pill shape", () => {
    render(<Alert pill>Rounded</Alert>);

    expect(screen.getByText("Rounded").className).toContain("rounded-full");
  });

  it("supports the brand and neutral tones", () => {
    const { rerender } = render(<Alert variant="brand">Brand</Alert>);
    expect(screen.getByText("Brand").className).toContain("bg-primary-soft");

    rerender(<Alert variant="neutral">Neutral</Alert>);
    expect(screen.getByText("Neutral").className).toContain("bg-surface-muted");
  });

  it("merges a custom className", () => {
    render(<Alert className="custom-class">Merged</Alert>);

    expect(screen.getByText("Merged").className).toContain("custom-class");
  });
});
