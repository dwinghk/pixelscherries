import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import ProgressPage from "./ProgressPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("ProgressPage", () => {
  it("renders the progress variants", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <ProgressPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Basic")).toBeInTheDocument();
    expect(screen.getByText("Colors")).toBeInTheDocument();
    expect(screen.getByText("Sizes")).toBeInTheDocument();
    expect(screen.getByText("Circular")).toBeInTheDocument();
  });
});