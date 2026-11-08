import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge } from "./badge";

describe("Badge status pill", () => {
  it("renders a label with the variant colour", () => {
    render(<Badge variant="brand">New</Badge>);

    expect(screen.getByText("New").className).toContain("bg-primary-soft");
  });

  it("defaults to the neutral variant", () => {
    render(<Badge>Idle</Badge>);

    expect(screen.getByText("Idle").className).toContain("bg-surface-muted");
  });
});

describe("Badge notification mode", () => {
  it("renders numeric content as a bubble over the anchor", () => {
    render(
      <Badge content={9}>
        <span data-testid="anchor">bell</span>
      </Badge>
    );

    const bubble = screen.getByText("9");
    expect(bubble.className).toContain("absolute");
    expect(screen.getByTestId("anchor")).toBeInTheDocument();
  });

  it("renders string content as-is", () => {
    render(
      <Badge content="New">
        <span />
      </Badge>
    );

    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("caps numeric content above maxCount with a plus suffix", () => {
    render(
      <Badge content={150} maxCount={99}>
        <span />
      </Badge>
    );

    expect(screen.getByText("99+")).toBeInTheDocument();
  });

  it("caps at 99 by default", () => {
    render(
      <Badge content={100}>
        <span />
      </Badge>
    );

    expect(screen.getByText("99+")).toBeInTheDocument();
  });

  it("renders inline when there is no anchor", () => {
    render(<Badge content={9} />);

    expect(screen.getByText("9").className).not.toContain("absolute");
  });

  it("renders an aria-hidden dot instead of content", () => {
    const { container } = render(
      <Badge dot aria-label="New notifications">
        <span />
      </Badge>
    );

    expect(screen.getByLabelText("New notifications")).toBeInTheDocument();
    expect(container.querySelector("[aria-hidden='true']")).toBeTruthy();
    expect(container.textContent).toBe("");
  });
});
