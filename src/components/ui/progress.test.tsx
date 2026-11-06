import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Progress, CircularProgress, ProgressSegments, ProgressSteps } from "./progress";

describe("Progress", () => {
  it("exposes the value through ARIA", () => {
    render(<Progress value={72} showLabel />);

    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "72");
    expect(screen.getByText("72%")).toBeInTheDocument();
  });

  it("clamps values outside the range", () => {
    render(<Progress value={140} max={100} showLabel />);

    expect(screen.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "100");
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("omits aria-valuenow while indeterminate", () => {
    render(<Progress indeterminate aria-label="Loading" />);

    const bar = screen.getByRole("progressbar");
    expect(bar).not.toHaveAttribute("aria-valuenow");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
  });
});

describe("CircularProgress", () => {
  it("draws an arc proportional to the value", () => {
    const { container } = render(<CircularProgress value={50} size={88} showLabel />);

    const arc = container.querySelectorAll("circle")[1];
    const circumference = Number(arc.getAttribute("stroke-dasharray"));
    expect(Number(arc.getAttribute("stroke-dashoffset"))).toBeCloseTo(circumference / 2, 5);
    expect(screen.getByText("50%")).toBeInTheDocument();
  });
});

describe("ProgressSegments", () => {
  it("sizes each segment and labels the legend", () => {
    const { container } = render(
      <ProgressSegments
        segments={[
          { value: 34, color: "brand", label: "Documents" },
          { value: 13, label: "Free", unfilled: true },
        ]}
      />
    );

    const bands = container.querySelectorAll("[role='progressbar'] > div");
    expect(bands).toHaveLength(1);
    expect(bands[0]).toHaveStyle({ width: "34%" });
    expect(screen.getByText("Free")).toBeInTheDocument();
  });
});

describe("ProgressSteps", () => {
  it("marks completed, active and upcoming steps", () => {
    render(<ProgressSteps current={1} steps={["Account", "Billing", "Team"]} />);

    expect(screen.getByText("Account")).toBeInTheDocument();
    expect(screen.getByText("Billing")).toHaveAttribute("aria-current", "step");
    expect(screen.getByText("Team")).not.toHaveAttribute("aria-current");
  });
});
