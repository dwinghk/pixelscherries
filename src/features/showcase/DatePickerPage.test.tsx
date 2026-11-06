import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import DatePickerPage from "./DatePickerPage";

beforeAll(async () => {
  await initI18n("en");
});

function renderPage() {
  return render(
    <ThemeProvider>
      <MockLocaleProvider>
        <DatePickerPage />
      </MockLocaleProvider>
    </ThemeProvider>
  );
}

describe("DatePickerPage", () => {
  it("renders every date picker section", () => {
    renderPage();

    for (const heading of [
      "Basic",
      "With value",
      "Input format",
      "Sizes",
      "Min / max bounds",
      "Disabled dates",
      "Prefix & suffix",
      "Clearable off",
      "Disabled",
      "With label",
    ]) {
      expect(screen.getByText(heading)).toBeInTheDocument();
    }
  });

  it("renders a trigger for every demo", () => {
    renderPage();

    expect(document.querySelectorAll('[aria-haspopup="dialog"]').length).toBeGreaterThanOrEqual(8);
  });
});
