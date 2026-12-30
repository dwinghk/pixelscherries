import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "@/app/App";
import { initI18n } from "@/i18n";
import { storage } from "@/lib/storage";
import { AUTH_SESSION_KEY } from "@/features/auth/AuthContext";
import { demoUserByRole } from "@/features/auth/mock-users";

beforeAll(async () => {
  await initI18n("en");
});

beforeEach(() => {
  localStorage.clear();
});

function seedStaff() {
  storage.set(AUTH_SESSION_KEY, demoUserByRole("staff"));
}

function renderApp(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

async function openClientDetails(user: ReturnType<typeof userEvent.setup>) {
  await user.click(await screen.findByRole("button", { name: "Client details" }));
  return screen.findByRole("dialog");
}

describe("Inbox client panel", () => {
  it("opens from the thread and shows the client overview", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const dialog = await openClientDetails(user);
    expect(within(dialog).getByText("Anna Lee")).toBeInTheDocument();
    expect(within(dialog).getByText("+852 9123 4567")).toBeInTheDocument();
    expect(within(dialog).getByText("VIP")).toBeInTheDocument();
    expect(within(dialog).getByText("Visits")).toBeInTheDocument();
    expect(within(dialog).getByText("WhatsApp opt-in")).toBeInTheDocument();
    expect(within(dialog).getByRole("tab", { name: "Overview" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(within(dialog).getByRole("tab", { name: "Bookings" })).toBeInTheDocument();
    expect(within(dialog).getByRole("tab", { name: "Notes" })).toBeInTheDocument();
  });

  it("lists the client's appointments in the Bookings tab", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const dialog = await openClientDetails(user);
    await user.click(within(dialog).getByRole("tab", { name: "Bookings" }));

    expect(within(dialog).getAllByText(/60-min Deep Tissue/).length).toBeGreaterThan(0);
    expect(within(dialog).getAllByText("Confirmed").length).toBeGreaterThan(0);
  });

  it("adds an internal note as the signed-in user", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const dialog = await openClientDetails(user);
    await user.click(within(dialog).getByRole("tab", { name: "Notes" }));
    expect(within(dialog).getByText("No notes yet")).toBeInTheDocument();
    expect(within(dialog).getByText(/never sent on WhatsApp/)).toBeInTheDocument();

    const noteField = within(dialog).getByLabelText("Internal note");
    await user.type(noteField, "Prefers firm pressure");
    const save = within(dialog).getByRole("button", { name: "Add note" });
    expect(save).toBeEnabled();
    await user.click(save);

    expect(within(dialog).getByText("Prefers firm pressure")).toBeInTheDocument();
    expect(within(dialog).getByText("Mei Chan")).toBeInTheDocument();
    expect(noteField).toHaveValue("");
  });

  it("keeps Add note disabled for empty or whitespace notes", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const dialog = await openClientDetails(user);
    await user.click(within(dialog).getByRole("tab", { name: "Notes" }));
    const save = within(dialog).getByRole("button", { name: "Add note" });
    expect(save).toBeDisabled();

    await user.type(within(dialog).getByLabelText("Internal note"), "   ");
    expect(save).toBeDisabled();
  });

  it("renders an inline panel for wide screens and opens the same client in the drawer", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_ben");

    await screen.findByTestId("thread");
    expect(screen.getByTestId("client-panel")).toBeInTheDocument();

    const dialog = await openClientDetails(user);
    expect(within(dialog).getByText("Ben Chan")).toBeInTheDocument();
  });

  it("labels the drawer's close button", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const dialog = await openClientDetails(user);
    expect(
      within(dialog).getByRole("button", { name: "Close client details" })
    ).toBeInTheDocument();
  });

  it("does not carry an unsaved note draft or the active tab to the next client", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const panel = screen.getByTestId("client-panel");
    await user.click(within(panel).getByRole("tab", { name: "Notes" }));
    await user.type(within(panel).getByLabelText("Internal note"), "Anna private note");

    await user.click(screen.getByRole("link", { name: /Ben Chan/ }));
    await within(await screen.findByTestId("thread")).findByRole("heading", { name: "Ben Chan" });

    const nextPanel = screen.getByTestId("client-panel");
    expect(within(nextPanel).getByRole("tab", { name: "Overview" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    expect(screen.queryByText("Anna private note")).not.toBeInTheDocument();

    await user.click(within(nextPanel).getByRole("tab", { name: "Notes" }));
    expect(within(nextPanel).getByText("No notes yet")).toBeInTheDocument();
  });
});
