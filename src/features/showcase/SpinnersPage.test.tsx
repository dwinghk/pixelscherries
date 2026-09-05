import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import SpinnersPage from "./SpinnersPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("SpinnersPage", () => {
  it("renders the spinner variants", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <SpinnersPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Sizes")).toBeInTheDocument();
    expect(screen.getByText("Colors")).toBeInTheDocument();
    expect(screen.getByText("With text")).toBeInTheDocument();
    expect(screen.getByText("Inside a button")).toBeInTheDocument();
  });
});