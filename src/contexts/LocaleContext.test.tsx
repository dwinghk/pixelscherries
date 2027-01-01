import { afterEach, beforeAll, beforeEach, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LocaleProvider, useLocale } from "./LocaleContext";
import { initI18n } from "@/i18n";

beforeAll(async () => {
  await initI18n("en");
});

beforeEach(() => {
  localStorage.clear();
  document.documentElement.dir = "ltr";
});

afterEach(() => {
  document.documentElement.dir = "ltr";
  localStorage.clear();
});

function Probe() {
  const { locale, direction, setDirection } = useLocale();
  return (
    <div>
      <span data-testid="locale">{locale}</span>
      <span>{direction}</span>
      <button onClick={() => setDirection(direction === "ltr" ? "rtl" : "ltr")}>direction</button>
    </div>
  );
}

describe("LocaleProvider direction", () => {
  it("applies and persists RTL", async () => {
    const user = userEvent.setup();
    const { unmount } = render(
      <LocaleProvider>
        <Probe />
      </LocaleProvider>
    );

    expect(screen.getByText("ltr")).toBeInTheDocument();
    expect(document.documentElement.dir).toBe("ltr");

    await user.click(screen.getByText("direction"));

    expect(screen.getByText("rtl")).toBeInTheDocument();
    expect(document.documentElement.dir).toBe("rtl");

    unmount();
    render(
      <LocaleProvider>
        <Probe />
      </LocaleProvider>
    );

    expect(screen.getByText("rtl")).toBeInTheDocument();
    expect(document.documentElement.dir).toBe("rtl");
  });

  it("falls back when stored locale or direction is invalid", () => {
    localStorage.setItem("com-dash:locale-v2", JSON.stringify("fr"));
    localStorage.setItem("com-dash:direction", JSON.stringify("up"));

    render(
      <LocaleProvider>
        <Probe />
      </LocaleProvider>
    );

    expect(screen.getByTestId("locale")).toHaveTextContent("en");
    expect(screen.getByText("ltr")).toBeInTheDocument();
  });
});
