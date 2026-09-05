import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import DropdownsPage from "./DropdownsPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("DropdownsPage", () => {
  it("renders the dropdown variants", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <DropdownsPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Basic")).toBeInTheDocument();
    expect(screen.getByText("With icons")).toBeInTheDocument();
    expect(screen.getByText("With header")).toBeInTheDocument();
    expect(screen.getByText("With badges")).toBeInTheDocument();
  });
});