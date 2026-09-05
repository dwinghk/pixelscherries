import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import DataTablesPage from "./DataTablesPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("DataTablesPage", () => {
  it("renders the data table variants", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <DataTablesPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Sorting & Pagination")).toBeInTheDocument();
    expect(screen.getByText("With Search")).toBeInTheDocument();
    expect(screen.getByText("With Selection")).toBeInTheDocument();
    expect(screen.getByText("With Row Actions")).toBeInTheDocument();
  });
});