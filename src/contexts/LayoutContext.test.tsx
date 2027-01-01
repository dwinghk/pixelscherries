import { beforeEach, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LayoutProvider, useLayout } from "./LayoutContext";

function Consumer() {
  const { collapsed, contentWidth, layout, toggleCollapsed, setContentWidth, setLayout } = useLayout();
  return (
    <div>
      <span>{collapsed ? "collapsed" : "expanded"}</span>
      <span>{contentWidth}</span>
      <span>{layout}</span>
      <button onClick={toggleCollapsed}>toggle</button>
      <button onClick={() => setContentWidth(contentWidth === "full" ? "boxed" : "full")}>width</button>
      <button onClick={() => setLayout(layout === "vertical" ? "horizontal" : "vertical")}>variant</button>
    </div>
  );
}

beforeEach(() => {
  localStorage.clear();
});

describe("LayoutProvider", () => {
  it("persists sidebar and content-width settings", async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <LayoutProvider>
        <Consumer />
      </LayoutProvider>
    );

    expect(screen.getByText("expanded")).toBeInTheDocument();
    expect(screen.getByText("full")).toBeInTheDocument();
    expect(screen.getByText("vertical")).toBeInTheDocument();

    await user.click(screen.getByText("toggle"));
    await user.click(screen.getByText("width"));
    await user.click(screen.getByText("variant"));

    expect(screen.getByText("collapsed")).toBeInTheDocument();
    expect(screen.getByText("boxed")).toBeInTheDocument();
    expect(screen.getByText("horizontal")).toBeInTheDocument();

    unmount();
    render(
      <LayoutProvider>
        <Consumer />
      </LayoutProvider>
    );

    expect(screen.getByText("collapsed")).toBeInTheDocument();
    expect(screen.getByText("boxed")).toBeInTheDocument();
    expect(screen.getByText("horizontal")).toBeInTheDocument();
  });

  it("falls back when stored layout settings have the wrong shape", () => {
    localStorage.setItem("com-dash:layout:collapsed", JSON.stringify("yes"));
    localStorage.setItem("com-dash:layout:width", JSON.stringify("narrow"));
    localStorage.setItem("com-dash:layout:variant", JSON.stringify("grid"));

    render(
      <LayoutProvider>
        <Consumer />
      </LayoutProvider>
    );

    expect(screen.getByText("expanded")).toBeInTheDocument();
    expect(screen.getByText("full")).toBeInTheDocument();
    expect(screen.getByText("vertical")).toBeInTheDocument();
  });
});
