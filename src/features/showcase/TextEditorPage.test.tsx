import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import TextEditorPage from "./TextEditorPage";

beforeAll(async () => {
  await initI18n("en");
});

function renderPage() {
  return render(
    <ThemeProvider>
      <MockLocaleProvider>
        <TextEditorPage />
      </MockLocaleProvider>
    </ThemeProvider>
  );
}

describe("TextEditorPage", () => {
  it("renders the editor sections and initial content", () => {
    renderPage();

    for (const heading of ["Editor", "Live HTML", "Placeholder"]) {
      expect(screen.getByText(heading)).toBeInTheDocument();
    }
    expect(screen.getAllByText(/Add the 5th subject/).length).toBeGreaterThan(0);
  });

  it("renders the toolbar", () => {
    renderPage();

    expect(screen.getAllByRole("button", { name: "Bold" }).length).toBeGreaterThan(0);
  });
});
