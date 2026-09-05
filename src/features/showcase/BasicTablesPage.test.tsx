import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import BasicTablesPage from "./BasicTablesPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("BasicTablesPage", () => {
  it("renders the table variants", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <BasicTablesPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Basic Table")).toBeInTheDocument();
    expect(screen.getByText("With Avatars")).toBeInTheDocument();
    expect(screen.getByText("With Progress")).toBeInTheDocument();
    expect(screen.getByText("With Actions")).toBeInTheDocument();
  });
});