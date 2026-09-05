import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import PaginationPage from "./PaginationPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("PaginationPage", () => {
  it("renders the pagination variants", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <PaginationPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Basic")).toBeInTheDocument();
    expect(screen.getByText("With ellipsis")).toBeInTheDocument();
    expect(screen.getByText("With first & last")).toBeInTheDocument();
    expect(screen.getByText("With info text")).toBeInTheDocument();
  });
});