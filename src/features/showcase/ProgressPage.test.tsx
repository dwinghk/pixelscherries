import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import ProgressPage from "./ProgressPage";

beforeAll(async () => {
  await initI18n("en");
});

function renderPage() {
  return render(
    <ThemeProvider>
      <MockLocaleProvider>
        <ProgressPage />
      </MockLocaleProvider>
    </ThemeProvider>
  );
}

describe("ProgressPage", () => {
  it("renders every progress variant section", () => {
    renderPage();

    for (const heading of [
      "Linear bars",
      "Sizes & label inside",
      "Striped & indeterminate",
      "Circular rings",
      "Stacked segments",
      "Steps",
      "Skeleton loaders",
    ]) {
      expect(screen.getByText(heading)).toBeInTheDocument();
    }
  });

  it("renders the stacked segment legend", () => {
    renderPage();

    expect(screen.getByText("Documents")).toBeInTheDocument();
    expect(screen.getByText("Free")).toBeInTheDocument();
  });
});
