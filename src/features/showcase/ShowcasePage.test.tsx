import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import ShowcasePage from "./ShowcasePage";

beforeAll(async () => {
  await initI18n("en");
});

describe("ShowcasePage", () => {
  it("renders buttons and data table", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <MemoryRouter>
            <ShowcasePage />
          </MemoryRouter>
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Buttons")).toBeInTheDocument();
    expect(screen.getByText("Data Table")).toBeInTheDocument();
  });
});
