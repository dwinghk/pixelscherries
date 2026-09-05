import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import ProjectsPage from "./ProjectsPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("ProjectsPage", () => {
  it("renders KPI cards and the project summary table", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <ProjectsPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Completed Projects")).toBeInTheDocument();
    expect(screen.getByText("Projects Summary")).toBeInTheDocument();
    expect(screen.getByText("Home Page")).toBeInTheDocument();
  });
});