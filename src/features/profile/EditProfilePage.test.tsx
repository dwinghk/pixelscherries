import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import EditProfilePage from "./EditProfilePage";

describe("EditProfilePage", () => {
  it("renders profile, edit form and projects table", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <EditProfilePage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("Emily Jecno")).toBeInTheDocument();
    expect(screen.getByText("Update Profile")).toBeInTheDocument();
    expect(screen.getByText("Add projects And Upload")).toBeInTheDocument();
  });
});