import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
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

function threadEl(): HTMLElement {
  return screen.getByTestId("thread");
}

function bubbleFor(text: string | RegExp): HTMLElement {
  const bubble = within(threadEl()).getByText(text).closest("[data-testid='message-bubble']");
  if (!bubble) throw new Error(`No message bubble found for ${String(text)}`);
  return bubble as HTMLElement;
}

describe("Inbox composer", () => {
  it("sends on Enter with an optimistic status that advances to read, and clears the field", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const textarea = await screen.findByLabelText("Message");
    await user.type(textarea, "See you at 3");
    await user.keyboard("{Enter}");

    expect(await within(threadEl()).findByText("See you at 3")).toBeInTheDocument();
    const bubble = bubbleFor("See you at 3");
    expect(within(bubble).getByText("Sending")).toBeInTheDocument();
    expect(textarea).toHaveValue("");

    await waitFor(
      () => expect(within(bubbleFor("See you at 3")).getByText("Read")).toBeInTheDocument(),
      { timeout: 3000 }
    );

    await user.type(textarea, "Next message");
    expect(screen.getByRole("button", { name: "Send" })).toBeEnabled();
  });

  it("inserts a newline on Shift+Enter without sending", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const textarea = await screen.findByLabelText("Message");
    await user.type(textarea, "line one{Shift>}{Enter}{/Shift}line two");

    expect(textarea).toHaveValue("line one\nline two");
    const bubbles = screen.getAllByTestId("message-bubble");
    expect(bubbles.some((bubble) => bubble.textContent?.includes("line one"))).toBe(false);
  });

  it("does not send blank text", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const textarea = await screen.findByLabelText("Message");
    await user.type(textarea, "   ");
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    await user.keyboard("{Enter}");

    expect(within(screen.getByTestId("thread")).queryByText("Sending")).not.toBeInTheDocument();
  });

  it("shows the closed-window state and sends an approved template instead", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_chris");

    const textarea = await screen.findByLabelText("Message");
    expect(screen.getByText("24-hour window closed")).toBeInTheDocument();
    expect(
      screen.getByText("Reply with an approved template to start the conversation again.")
    ).toBeInTheDocument();
    expect(textarea).toBeDisabled();
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();

    const templateButton = screen.getByRole("button", { name: "Template" });
    expect(templateButton).toBeEnabled();
    await user.click(templateButton);
    await user.click(await screen.findByRole("menuitem", { name: "Send booking_followup" }));

    expect(
      await within(threadEl()).findByText(
        "Hi Chris Wong, following up on your booking at Serenity Massage. Reply here if you need any changes."
      )
    ).toBeInTheDocument();
    expect(within(threadEl()).getByText("Template · booking_followup")).toBeInTheDocument();
    expect(await screen.findByText("Template sent")).toBeInTheDocument();
  });

  it("retries a failed message and progresses it to read", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_diana");

    const failedText = "Hi Diana, I'll check Mei's availability and send you a link.";
    await within(threadEl()).findByText(failedText);
    const bubble = bubbleFor(failedText);
    expect(within(bubble).getByText("Failed")).toBeInTheDocument();

    await user.click(within(bubble).getByRole("button", { name: "Retry" }));
    expect(within(bubbleFor(failedText)).getByText("Sending")).toBeInTheDocument();
    expect(
      within(bubbleFor(failedText)).queryByRole("button", { name: "Retry" })
    ).not.toBeInTheDocument();

    await waitFor(
      () => expect(within(bubbleFor(failedText)).getByText("Read")).toBeInTheDocument(),
      { timeout: 3000 }
    );
  });

  it("does not send when Enter is pressed during IME composition", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const textarea = await screen.findByLabelText("Message");
    await user.type(textarea, "你好");

    const composingEnter = new KeyboardEvent("keydown", {
      key: "Enter",
      code: "Enter",
      bubbles: true,
      cancelable: true,
    });
    Object.defineProperty(composingEnter, "isComposing", { value: true });
    fireEvent(textarea, composingEnter);

    expect(textarea).toHaveValue("你好");
    expect(within(screen.getByTestId("thread")).queryByText("Sending")).not.toBeInTheDocument();
  });

  it("disables Attach and New booking with an explicit coming-next label", async () => {
    seedStaff();
    renderApp("/inbox/conv_anna");

    const attach = await screen.findByRole("button", { name: /Attach/ });
    expect(attach).toBeDisabled();
    expect(attach).toHaveAccessibleName(/coming/);

    const newBooking = screen.getByRole("button", { name: /New booking/ });
    expect(newBooking).toBeDisabled();
    expect(newBooking).toHaveAccessibleName(/coming/);
  });

  it("renders an enabled composer on a direct deep link to an open conversation", async () => {
    seedStaff();
    renderApp("/inbox/conv_anna");

    expect(await screen.findByTestId("composer")).toBeInTheDocument();
    expect(await screen.findByLabelText("Message")).toBeEnabled();
  });

  it("discards an unsent draft when switching to another conversation", async () => {
    const user = userEvent.setup();
    seedStaff();
    renderApp("/inbox/conv_anna");

    const textarea = await screen.findByLabelText("Message");
    await user.type(textarea, "Draft for Anna");
    await user.click(screen.getByRole("link", { name: /Ben Chan/ }));

    await within(await screen.findByTestId("thread")).findByRole("heading", { name: "Ben Chan" });
    expect(screen.getByLabelText("Message")).toHaveValue("");
    expect(screen.queryByText("Draft for Anna")).not.toBeInTheDocument();
  });
});
