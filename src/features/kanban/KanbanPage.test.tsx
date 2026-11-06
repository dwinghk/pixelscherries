import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { MockLocaleProvider } from "@/test/helpers";
import KanbanPage from "./KanbanPage";

function renderPage() {
  return render(
    <ThemeProvider>
      <MockLocaleProvider>
        <KanbanPage />
      </MockLocaleProvider>
    </ThemeProvider>
  );
}

describe("KanbanPage", () => {
  it("renders the Jira-style columns and issue cards", () => {
    renderPage();

    for (const column of ["To Do", "In Progress", "In Dev", "Done"]) {
      expect(screen.getByRole("heading", { name: new RegExp(column) })).toBeInTheDocument();
    }
    expect(screen.getByText("EAPP-59")).toBeInTheDocument();
    expect(screen.getByText("[DEV] Update the email prefix from TRN to DEV")).toBeInTheDocument();
  });

  it("adds an issue inline", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getAllByRole("button", { name: /add card/i })[0]);
    await user.type(screen.getByPlaceholderText("Issue title"), "New Jira issue{Enter}");

    expect(screen.getByText("New Jira issue")).toBeInTheDocument();
  });

  it("edits a card title and shows the issue details", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getAllByRole("button", { name: "Edit issue" })[0]);
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getAllByText("EAPP-18").length).toBeGreaterThan(0);
    expect(within(dialog).getByText("Priority")).toBeInTheDocument();
    expect(within(dialog).getByText("Assignee")).toBeInTheDocument();
    expect(within(dialog).getByLabelText("Description")).toBeInTheDocument();

    const title = within(dialog).getByLabelText("Title");
    await user.clear(title);
    await user.type(title, "Updated title");
    await user.click(within(dialog).getByRole("button", { name: "Save" }));

    expect(screen.getByText("Updated title")).toBeInTheDocument();
  });

  it("adds an attachment to an issue", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getAllByRole("button", { name: "Edit issue" })[0]);
    const dialog = screen.getByRole("dialog");
    await user.upload(
      within(dialog).getByLabelText("Upload attachment"),
      new File(["hello"], "spec.pdf", { type: "application/pdf" })
    );
    expect(within(dialog).getByText("spec.pdf")).toBeInTheDocument();

    await user.click(within(dialog).getByRole("button", { name: "Save" }));
    await user.click(screen.getAllByRole("button", { name: "Edit issue" })[0]);
    expect(screen.getByText("spec.pdf")).toBeInTheDocument();
  });

  it("changes the assignee", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getAllByRole("button", { name: "Edit issue" })[0]);
    const dialog = screen.getByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: /Melissa Smith/ }));
    await user.click(within(dialog).getByRole("option", { name: /Jason Momoa/ }));
    await user.click(within(dialog).getByRole("button", { name: "Save" }));

    await user.click(screen.getAllByRole("button", { name: "Edit issue" })[0]);
    expect(within(screen.getByRole("dialog")).getByText("Jason Momoa")).toBeInTheDocument();
  });

  it("adds a comment in the activity section", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.click(screen.getAllByRole("button", { name: "Edit issue" })[0]);
    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("Activity")).toBeInTheDocument();
    expect(within(dialog).getByText("local test problem, have to check")).toBeInTheDocument();

    await user.type(within(dialog).getByLabelText("Add a comment"), "Looks good to me");
    await user.click(within(dialog).getByRole("button", { name: "Comment" }));
    expect(within(dialog).getByText("Looks good to me")).toBeInTheDocument();

    await user.click(within(dialog).getByRole("button", { name: "Save" }));
    await user.click(screen.getAllByRole("button", { name: "Edit issue" })[0]);
    expect(screen.getByText("Looks good to me")).toBeInTheDocument();
  });
});
