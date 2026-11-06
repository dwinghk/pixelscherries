import { useState } from "react";
import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { addDays, format } from "date-fns";
import { DatePicker, type DatePickerProps } from "./date-picker";

// Radix's focus restore blocks jsdom for ~16s when the popover unmounts. This
// lightweight stand-in keeps the DatePicker's own open/close logic under test;
// the real popover is exercised in the browser.
vi.mock("@radix-ui/react-popover", async () => {
  const React = await import("react");
  type Context = { open: boolean; setOpen: (open: boolean) => void };
  const PopoverContext = React.createContext<Context | null>(null);

  function Root(props: { open?: boolean; onOpenChange?: (open: boolean) => void; children?: React.ReactNode }) {
    return (
      <PopoverContext.Provider value={{ open: props.open ?? false, setOpen: (next) => props.onOpenChange?.(next) }}>
        {props.children}
      </PopoverContext.Provider>
    );
  }

  function Trigger(props: { children: React.ReactElement<Record<string, unknown>> }) {
    const context = React.useContext(PopoverContext)!;
    return React.cloneElement(props.children, {
      onClick: () => context.setOpen(!context.open),
      "aria-haspopup": "dialog",
      "aria-expanded": context.open,
    });
  }

  function Portal(props: { children?: React.ReactNode }) {
    return <>{props.children}</>;
  }

  function Content(props: { children?: React.ReactNode }) {
    const context = React.useContext(PopoverContext)!;
    return context.open ? <div role="dialog">{props.children}</div> : null;
  }

  return { Root, Trigger, Portal, Content };
});

function Harness({
  initial = null,
  ...props
}: { initial?: Date | null } & Partial<Omit<DatePickerProps, "value" | "onChange">>) {
  const [value, setValue] = useState<Date | null>(initial);
  return <DatePicker value={value} onChange={setValue} {...props} />;
}

// Tests that mount the popover run last: Radix's deferred focus restore is slow
// under jsdom, and its blank timer would otherwise leak into the next test.
describe("DatePicker", () => {
  it("formats the displayed date", () => {
    render(<Harness initial={new Date(2026, 9, 15)} inputFormat="dd/MM/yyyy" />);

    expect(screen.getByRole("button", { name: "15/10/2026" })).toBeInTheDocument();
  });

  it("supports input sizes", () => {
    render(<DatePicker value={null} onChange={() => {}} size="lg" />);

    expect(screen.getByRole("button", { name: /Pick a date/ }).className).toContain("h-12");
  });

  it("renders prefix and suffix affixes", () => {
    render(
      <Harness
        inputPrefix={<span data-testid="prefix">From</span>}
        inputSuffix={<span data-testid="suffix">UTC</span>}
      />
    );

    expect(screen.getByTestId("prefix")).toBeInTheDocument();
    expect(screen.getByTestId("suffix")).toBeInTheDocument();
  });

  it("is disabled when requested", () => {
    render(<DatePicker value={null} onChange={() => {}} disabled />);

    expect(screen.getByRole("button", { name: /Pick a date/ })).toBeDisabled();
  });

  it("opens the calendar and selects a date", () => {
    render(<Harness />);

    fireEvent.click(screen.getByRole("button", { name: /Pick a date/ }));
    const today = new Date();
    fireEvent.click(screen.getByRole("button", { name: format(today, "MMMM d, yyyy") }));

    expect(screen.getByRole("button", { name: format(today, "MMM d, yyyy") })).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("clears the selected date", () => {
    render(<Harness initial={new Date(2026, 9, 15)} />);

    fireEvent.click(screen.getByRole("button", { name: /Oct 15, 2026/ }));
    fireEvent.click(screen.getByRole("button", { name: "Clear" }));

    expect(screen.getByRole("button", { name: /Pick a date/ })).toBeInTheDocument();
  });

  it("hides the clear action when clearable is false", () => {
    render(<Harness initial={new Date(2026, 9, 15)} clearable={false} />);

    fireEvent.click(screen.getByRole("button", { name: /Oct 15, 2026/ }));

    expect(screen.queryByRole("button", { name: "Clear" })).not.toBeInTheDocument();
  });

  it("disables dates rejected by disabledDate", () => {
    render(<Harness disabledDate={(day) => day.getDay() === 6} />);

    fireEvent.click(screen.getByRole("button", { name: /Pick a date/ }));
    const first = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const saturday = addDays(first, (6 - first.getDay() + 7) % 7);
    const monday = addDays(first, (1 - first.getDay() + 7) % 7);

    expect(screen.getByRole("button", { name: format(saturday, "MMMM d, yyyy") })).toBeDisabled();
    expect(screen.getByRole("button", { name: format(monday, "MMMM d, yyyy") })).toBeEnabled();
  });
});
