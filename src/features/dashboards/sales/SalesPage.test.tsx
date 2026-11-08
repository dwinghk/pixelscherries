import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { ToastProvider } from "@/components/ui/toast-provider";
import { initI18n } from "@/i18n";
import SalesPage from "./SalesPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("SalesPage", () => {
  it("renders KPI cards, pipeline, and recent deals", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <ToastProvider>
            <SalesPage />
          </ToastProvider>
        </MockLocaleProvider>
      </ThemeProvider>
    );

    expect(screen.getByText("Sales overview")).toBeInTheDocument();
    expect(screen.getByText("Closed revenue")).toBeInTheDocument();
    expect(screen.getByText("Pipeline by stage")).toBeInTheDocument();
    expect(screen.getByText("Enterprise rollout")).toBeInTheDocument();
  });
});
