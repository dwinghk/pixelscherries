import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Calendar } from "./calendar";

describe("Calendar", () => {
  it("renders the requested month", () => {
    render(<Calendar month={new Date(2026, 9, 1)} onSelect={() => {}} />);

    expect(screen.getByText("October 2026")).toBeInTheDocument();
  });

  it("selects a day", async () => {
    const onSelect = vi.fn();
    render(<Calendar month={new Date(2026, 9, 1)} onSelect={onSelect} />);

    await userEvent.click(screen.getByRole("button", { name: "October 15, 2026" }));

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect.mock.calls[0][0].getDate()).toBe(15);
  });

  it("moves between months", async () => {
    render(<Calendar selected={new Date(2026, 9, 15)} onSelect={() => {}} />);

    expect(screen.getByText("October 2026")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByText("November 2026")).toBeInTheDocument();
  });

  it("disables dates rejected by disabledDate", () => {
    render(<Calendar month={new Date(2026, 9, 1)} onSelect={() => {}} disabledDate={(day) => day.getDay() === 6} />);

    expect(screen.getByRole("button", { name: "October 3, 2026" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "October 5, 2026" })).toBeEnabled();
  });

  it("disables days outside the allowed range", () => {
    render(
      <Calendar
        month={new Date(2026, 9, 1)}
        onSelect={() => {}}
        minDate={new Date(2026, 9, 10)}
        maxDate={new Date(2026, 9, 20)}
      />
    );

    expect(screen.getByRole("button", { name: "October 5, 2026" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "October 15, 2026" })).toBeEnabled();
  });

  it("renders events in the large layout", () => {
    render(
      <Calendar
        size="lg"
        month={new Date(2026, 9, 1)}
        onSelect={() => {}}
        events={[{ date: new Date(2026, 9, 15), title: "Design review", color: "info" }]}
      />
    );

    expect(screen.getByText("Design review")).toBeInTheDocument();
  });

  it("calls onDayClick when a day is clicked", () => {
    const onDayClick = vi.fn();
    render(<Calendar size="lg" month={new Date(2026, 9, 1)} onSelect={() => {}} onDayClick={onDayClick} />);

    fireEvent.click(screen.getByRole("button", { name: "October 15, 2026" }));

    expect(onDayClick).toHaveBeenCalledTimes(1);
    expect(onDayClick.mock.calls[0][0].getDate()).toBe(15);
  });

  it("hides its header when asked", () => {
    render(<Calendar month={new Date(2026, 9, 1)} onSelect={() => {}} showHeader={false} />);

    expect(screen.queryByRole("button", { name: "Next month" })).not.toBeInTheDocument();
    expect(screen.queryByText("October 2026")).not.toBeInTheDocument();
  });
});
