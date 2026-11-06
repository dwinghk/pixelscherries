import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import AlertsPage from "./AlertsPage";

beforeAll(async () => {
  await initI18n("en");
});

function renderPage() {
  return render(
    <ThemeProvider>
      <MockLocaleProvider>
        <AlertsPage />
      </MockLocaleProvider>
    </ThemeProvider>
  );
}

describe("AlertsPage", () => {
  it("renders every alert section", () => {
    renderPage();

    for (const heading of ["Soft alerts", "Solid alerts", "Outline alerts", "Pill alerts", "With links"]) {
      expect(screen.getByText(heading)).toBeInTheDocument();
    }
  });

  it("renders alert links", () => {
    renderPage();

    expect(screen.getAllByText("an example link").length).toBeGreaterThan(0);
  });
});
