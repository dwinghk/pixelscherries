import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import AnalyticsPage from "./AnalyticsPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("AnalyticsPage", () => {
  it("renders KPI cards and chart titles", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <AnalyticsPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Active Users")).toBeInTheDocument();
    expect(screen.getByText(/revenue/i)).toBeInTheDocument();
  });
});
