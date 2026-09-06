import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import KanbanPage from "./KanbanPage";

describe("KanbanPage", () => {
  it("renders the board columns and project header", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <KanbanPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("To-Do List")).toBeInTheDocument();
    expect(screen.getByText("In Progress")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
    expect(screen.getByText("Workload Company Profile Websites Development")).toBeInTheDocument();
  });
});