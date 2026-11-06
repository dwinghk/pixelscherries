import { beforeAll, describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { format } from "date-fns";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import { initI18n } from "@/i18n";
import CalendarPage from "./CalendarPage";

beforeAll(async () => {
  await initI18n("en");
});

function renderPage() {
  return render(
    <ThemeProvider>
      <MockLocaleProvider>
        <CalendarPage />
      </MockLocaleProvider>
    </ThemeProvider>
  );
}

describe("CalendarPage", () => {
  it("renders the current month and seeded events", () => {
    renderPage();

    expect(screen.getByText(format(new Date(), "MMMM yyyy"))).toBeInTheDocument();
    expect(screen.getByText("Team standup")).toBeInTheDocument();
  });

  it("adds an event from the dialog", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole("button", { name: /add event/i }));
    await user.type(screen.getByLabelText("Title"), "Sprint planning");
    await user.click(screen.getByRole("button", { name: "Save event" }));

    expect(screen.getByText("Sprint planning")).toBeInTheDocument();
  });
});
