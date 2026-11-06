import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import CheckboxRadioPage from "./CheckboxRadioPage";

beforeAll(async () => {
  await initI18n("en");
});

function renderPage() {
  return render(
    <ThemeProvider>
      <MockLocaleProvider>
        <CheckboxRadioPage />
      </MockLocaleProvider>
    </ThemeProvider>
  );
}

describe("CheckboxRadioPage", () => {
  it("renders every selection control section", () => {
    renderPage();

    for (const heading of [
      "Checkbox states",
      "Checkbox sizes",
      "Checkbox colors",
      "Radio groups",
      "Switches",
      "With labels",
    ]) {
      expect(screen.getByText(heading)).toBeInTheDocument();
    }
  });

  it("shows an indeterminate checkbox", () => {
    renderPage();

    const mixed = screen
      .getAllByRole("checkbox")
      .find((el) => el.getAttribute("aria-checked") === "mixed");
    expect(mixed).toBeTruthy();
  });
});
