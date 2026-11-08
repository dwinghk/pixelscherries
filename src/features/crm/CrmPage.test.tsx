import { beforeAll, describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import CrmPage from "./CrmPage";

beforeAll(async () => {
  await initI18n("en");
});

function renderPage() {
  return render(
    <ThemeProvider>
      <MockLocaleProvider>
        <CrmPage />
      </MockLocaleProvider>
    </ThemeProvider>
  );
}

describe("CrmPage", () => {
  it("renders contacts and deals", () => {
    renderPage();
    expect(screen.getByText("CRM")).toBeInTheDocument();
    expect(screen.getByText("Contacts")).toBeInTheDocument();
    expect(screen.getByText("Deals")).toBeInTheDocument();
    expect(screen.getByText("Add Contact")).toBeInTheDocument();
  });

  it("validates and adds a contact", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole("button", { name: /add contact/i }));
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Add Contact" }));
    expect(within(dialog).getByText("Name is required")).toBeInTheDocument();

    await user.type(within(dialog).getByLabelText("Name"), "Jane Doe");
    await user.click(within(dialog).getByRole("button", { name: "Add Contact" }));
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Jane Doe")).toBeInTheDocument();
  });
});