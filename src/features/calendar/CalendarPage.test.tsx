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
    await user.click(screen.getByRole("button", { name: "Save" }));
    await user.click(screen.getByRole("button", { name: "List" }));

    expect(screen.getByText("Sprint planning")).toBeInTheDocument();
  });

  it("saves event details", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole("button", { name: /add event/i }));
    await user.type(screen.getByLabelText("Title"), "Board meeting");
    await user.selectOptions(screen.getByLabelText("Category"), "Deadline");
    await user.type(screen.getByLabelText("Location"), "Room 4");
    await user.click(screen.getByRole("button", { name: "Save" }));
    await user.click(screen.getByRole("button", { name: "List" }));

    expect(screen.getByText("Board meeting")).toBeInTheDocument();
    expect(screen.getByText(/Room 4/)).toBeInTheDocument();
  });

  it("switches to the list view with event times", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole("button", { name: "List" }));

    expect(screen.getByText("Team standup")).toBeInTheDocument();
    expect(screen.getByText("9:00 AM")).toBeInTheDocument();
  });

  it("renders week and day views", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getByRole("button", { name: "Week" }));
    expect(screen.getByText("Team standup")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Day" }));
    expect(screen.getByText("Team standup")).toBeInTheDocument();
    expect(screen.getByText("9:00 AM")).toBeInTheDocument();
    expect(screen.getByText("all-day")).toBeInTheDocument();
    expect(screen.getByText("12:00am")).toBeInTheDocument();
    expect(screen.getByText("11:00pm")).toBeInTheDocument();
  });

  it("filters events by search", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.type(screen.getByLabelText("Search events"), "Team");

    expect(screen.getByText("Team standup")).toBeInTheDocument();
    expect(screen.queryByText("Design review")).not.toBeInTheDocument();
  });
});
