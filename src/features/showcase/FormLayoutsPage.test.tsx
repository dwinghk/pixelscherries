import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import FormLayoutsPage from "./FormLayoutsPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("FormLayoutsPage", () => {
  it("renders the form layout patterns", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <FormLayoutsPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Vertical Form")).toBeInTheDocument();
    expect(screen.getByText("Horizontal Form")).toBeInTheDocument();
    expect(screen.getByText("Inline Form")).toBeInTheDocument();
    expect(screen.getByText("Two Column Form")).toBeInTheDocument();
  });
});