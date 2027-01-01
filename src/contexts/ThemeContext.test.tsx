import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider, useTheme } from "./ThemeContext";

function Probe() {
  const { theme, accent, toggleTheme, setAccent } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <span data-testid="accent">{accent}</span>
      <button onClick={toggleTheme}>toggle</button>
      <button onClick={() => setAccent("violet")}>violet</button>
    </div>
  );
}

beforeEach(() => localStorage.clear());

describe("ThemeContext", () => {
  it("defaults to sunset + light and applies accent attr", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    );
    expect(screen.getByTestId("theme").textContent).toBe("light");
    expect(screen.getByTestId("accent").textContent).toBe("sunset");
    expect(document.documentElement.dataset.accent).toBe("sunset");
  });
  it("toggles theme and sets dark class", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    );
    fireEvent.click(screen.getByText("toggle"));
    expect(screen.getByTestId("theme").textContent).toBe("dark");
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
  it("switches accent", () => {
    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    );
    fireEvent.click(screen.getByText("violet"));
    expect(document.documentElement.dataset.accent).toBe("violet");
  });

  it("falls back when stored theme and accent are invalid", () => {
    localStorage.setItem("com-dash:theme", JSON.stringify(42));
    localStorage.setItem("com-dash:accent", JSON.stringify("neon"));

    render(
      <ThemeProvider>
        <Probe />
      </ThemeProvider>
    );

    expect(screen.getByTestId("theme").textContent).toBe("light");
    expect(screen.getByTestId("accent").textContent).toBe("sunset");
    expect(document.documentElement.dataset.accent).toBe("sunset");
  });
});
