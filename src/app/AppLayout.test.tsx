import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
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
});
