import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import CrmPage from "./CrmPage";

beforeAll(async () => {
  await initI18n("en");
});

describe("CrmPage", () => {
  it("renders contacts and deals", () => {
    render(
      <ThemeProvider>
        <MockLocaleProvider>
          <CrmPage />
        </MockLocaleProvider>
      </ThemeProvider>
    );
    expect(screen.getByText("CRM")).toBeInTheDocument();
    expect(screen.getByText("Contacts")).toBeInTheDocument();
    expect(screen.getByText("Deals")).toBeInTheDocument();
    expect(screen.getByText("Add Contact")).toBeInTheDocument();
  });
});