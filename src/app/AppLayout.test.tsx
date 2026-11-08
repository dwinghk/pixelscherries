import { beforeAll, describe, it, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ToastProvider } from "@/components/ui/toast-provider";
import { initI18n } from "@/i18n";
import { AppLayout } from "./AppLayout";

beforeAll(async () => {
  await initI18n("en");
});

describe("AppLayout", () => {
  it("renders sidebar, topbar and outlet", () => {
    render(
      <ThemeProvider>
        <LocaleProvider>
          <ToastProvider>
            <MemoryRouter initialEntries={["/ui/components"]}>
              <Routes>
                <Route path="/" element={<AppLayout />}>
                  <Route path="ui/components" element={<div>Showcase</div>} />
                </Route>
              </Routes>
            </MemoryRouter>
          </ToastProvider>
        </LocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByTestId("app-shell")).toBeInTheDocument();
  });

  it("renders the horizontal layout navigation", () => {
    localStorage.setItem("com-dash:layout:variant", JSON.stringify("horizontal"));

    render(
      <ThemeProvider>
        <LocaleProvider>
          <ToastProvider>
            <MemoryRouter initialEntries={["/ui/components"]}>
              <Routes>
                <Route path="/" element={<AppLayout />}>
                  <Route path="ui/components" element={<div>Showcase</div>} />
                </Route>
              </Routes>
            </MemoryRouter>
          </ToastProvider>
        </LocaleProvider>
      </ThemeProvider>
    );

    expect(screen.getByRole("link", { name: "Analytics" })).toHaveAttribute("href", "/dashboards/analytics");
    localStorage.clear();
  });

  it("opens the mobile search entry from the topbar", () => {
    render(
      <ThemeProvider>
        <LocaleProvider>
          <ToastProvider>
            <MemoryRouter initialEntries={["/ui/components"]}>
              <Routes>
                <Route path="/" element={<AppLayout />}>
                  <Route path="ui/components" element={<div>Showcase</div>} />
                </Route>
              </Routes>
            </MemoryRouter>
          </ToastProvider>
        </LocaleProvider>
      </ThemeProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Search" }));
    expect(screen.getByRole("search")).toBeInTheDocument();
  });
});
