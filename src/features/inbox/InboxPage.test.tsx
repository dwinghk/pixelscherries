import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import App from "@/app/App";
import { initI18n } from "@/i18n";
import { storage } from "@/lib/storage";
import { AUTH_SESSION_KEY } from "@/features/auth/AuthContext";
import { demoUserByRole } from "@/features/auth/mock-users";
import type { Role } from "@/features/auth/types";

beforeAll(async () => {
  await initI18n("en");
});

beforeEach(() => {
  localStorage.clear();
});

function seedSession(role: Role) {
  storage.set(AUTH_SESSION_KEY, demoUserByRole(role));
}

function renderApp(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

function rowTexts() {
  return screen.getAllByTestId("conversation-row").map((row) => row.textContent ?? "");
}

describe("Inbox workspace", () => {
  it("renders the seeded conversation list sorted by last activity, filters and the select prompt", async () => {
    seedSession("staff");
    renderApp("/inbox");

    await screen.findByTestId("conversation-list");
    const texts = rowTexts();
    expect(texts).toHaveLength(6);
    expect(texts[0]).toContain("Diana Ho");
    expect(texts[1]).toContain("Ben Chan");
    expect(texts[2]).toContain("Anna Lee");
    expect(texts[3]).toContain("Grace Tam");
    expect(texts[4]).toContain("Ethan Lam");
    expect(texts[5]).toContain("Chris Wong");

    for (const name of ["All", "Mine", "Unassigned", "Unread"]) {
      expect(screen.getByRole("button", { name })).toBeInTheDocument();
    }
    expect(screen.getByText("Select a conversation")).toBeInTheDocument();
  });

  it("opens a thread from the list, clears unread and highlights the selected row", async () => {
    const user = userEvent.setup();
    seedSession("staff");
    renderApp("/inbox");

    await screen.findByTestId("conversation-list");
    expect(screen.getByLabelText("2 unread")).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: /Ben Chan/ }));
    const thread = await screen.findByTestId("thread");
    expect(within(thread).getByRole("heading", { name: "Ben Chan" })).toBeInTheDocument();
    expect(within(thread).getByText("Also, do you have parking nearby?")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Ben Chan/ })).toHaveAttribute("aria-current", "page");
    expect(screen.queryByLabelText("2 unread")).not.toBeInTheDocument();
  });

  it("searches by phone digits and filters by unread and mine for staff", async () => {
    const user = userEvent.setup();
    seedSession("staff");
    renderApp("/inbox");

    await screen.findByTestId("conversation-list");
    const search = screen.getByLabelText("Search conversations");
    await user.type(search, "9456");
    await waitFor(() => expect(screen.getAllByTestId("conversation-row")).toHaveLength(1));
    expect(rowTexts()[0]).toContain("Ben Chan");

    await user.click(screen.getByRole("button", { name: "Clear search" }));
    await user.click(screen.getByRole("button", { name: "Unread" }));
    expect(rowTexts()).toHaveLength(4);
    expect(rowTexts()[0]).toContain("Diana Ho");
    expect(rowTexts()[1]).toContain("Ben Chan");
    expect(rowTexts()[2]).toContain("Anna Lee");
    expect(rowTexts()[3]).toContain("Ethan Lam");

    await user.click(screen.getByRole("button", { name: "Mine" }));
    const mine = rowTexts();
    expect(mine).toHaveLength(3);
    expect(mine[0]).toContain("Diana Ho");
    expect(mine[1]).toContain("Anna Lee");
    expect(mine[2]).toContain("Chris Wong");
  });

  it("uses the signed-in account for Mine and supports Unassigned", async () => {
    const user = userEvent.setup();
    seedSession("shop_admin");
    renderApp("/inbox");

    await screen.findByTestId("conversation-list");
    await user.click(screen.getByRole("button", { name: "Mine" }));
    expect(rowTexts()).toHaveLength(1);
    expect(rowTexts()[0]).toContain("Grace Tam");

    await user.click(screen.getByRole("button", { name: "Unassigned" }));
    expect(rowTexts()).toHaveLength(1);
    expect(rowTexts()[0]).toContain("Ethan Lam");
  });

  it("renders a deep-linked thread with day separators and wrappable long bodies", async () => {
    seedSession("staff");
    renderApp("/inbox/conv_ben");

    const thread = await screen.findByTestId("thread");
    expect(within(thread).getByText(/Great, thank you!/)).toBeInTheDocument();
    const body = within(thread)
      .getByText(/Great, thank you!/)
      .closest("[data-testid='message-body']");
    expect(body).toHaveClass("whitespace-pre-wrap", "break-words");
    expect(within(thread).getAllByTestId("day-separator").length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByLabelText("2 unread")).not.toBeInTheDocument();
  });

  it("shows an explicit not-found state for an unknown conversation and a way back", async () => {
    const user = userEvent.setup();
    seedSession("staff");
    renderApp("/inbox/nope");

    await screen.findByRole("heading", { name: "Conversation not found" });
    expect(screen.getByText("This conversation does not exist or is no longer available.")).toBeInTheDocument();
    expect(screen.getByTestId("conversation-list")).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Back to inbox" }));
    expect(await screen.findByText("Select a conversation")).toBeInTheDocument();
  });

  it("guards the inbox for signed-out and super-admin visitors", async () => {
    const first = renderApp("/inbox");
    expect(await screen.findByRole("heading", { name: "Sign in" })).toBeInTheDocument();
    expect(screen.queryByTestId("conversation-list")).not.toBeInTheDocument();
    first.unmount();

    localStorage.clear();
    seedSession("super_admin");
    renderApp("/inbox");
    expect(await screen.findByRole("heading", { name: "Overview" })).toBeInTheDocument();
    expect(screen.queryByTestId("conversation-list")).not.toBeInTheDocument();
  });

  it("switches the inbox copy to Traditional Chinese", async () => {
    const user = userEvent.setup();
    seedSession("staff");
    renderApp("/inbox");

    await screen.findByTestId("conversation-list");
    await user.click(screen.getByRole("button", { name: "Language" }));
    expect(await screen.findByRole("heading", { name: "收件匣" })).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: "全部" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "我的" })).toBeInTheDocument();
    expect(screen.getByText("選擇一個對話")).toBeInTheDocument();
  });

  it("opens Anna's thread from Today's Open chat button", async () => {
    const user = userEvent.setup();
    seedSession("shop_admin");
    renderApp("/today");

    const openChatButtons = await screen.findAllByRole("button", { name: "Open chat" });
    await user.click(openChatButtons[0]);
    const thread = await screen.findByTestId("thread");
    expect(within(thread).getByRole("heading", { name: "Anna Lee" })).toBeInTheDocument();
    expect(
      within(thread).getByText("Is 3pm still available for a 60-minute deep tissue?")
    ).toBeInTheDocument();
  });

  it("keeps a sent message when navigating to Today and back", async () => {
    const user = userEvent.setup();
    seedSession("staff");
    renderApp("/inbox/conv_anna");

    const textarea = await screen.findByLabelText("Message");
    await user.type(textarea, "Back in a moment");
    await user.keyboard("{Enter}");
    expect(
      await within(await screen.findByTestId("thread")).findByText("Back in a moment")
    ).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Today" }));
    expect(await screen.findByTestId("today-page")).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Inbox" }));
    await screen.findByTestId("conversation-list");
    await user.click(screen.getByRole("link", { name: /Anna Lee/ }));

    const thread = await screen.findByTestId("thread");
    expect(await within(thread).findByText("Back in a moment")).toBeInTheDocument();
  });
});
