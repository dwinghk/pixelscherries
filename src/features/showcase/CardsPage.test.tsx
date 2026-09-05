import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import CardsPage from "./CardsPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("CardsPage", () => {
  it("renders the card variants", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <CardsPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Basic Card")).toBeInTheDocument();
    expect(screen.getByText("Card with Image")).toBeInTheDocument();
    expect(screen.getByText(/image sits on the left/i)).toBeInTheDocument();
    expect(screen.getByText("More Card Variants")).toBeInTheDocument();
  });
});