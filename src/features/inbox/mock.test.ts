import { afterEach, describe, expect, it, vi } from "vitest";
import { createInboxStore } from "./mock";
import {
  getClientNotes,
  isWindowOpen,
  listConversations,
  renderTemplateBody,
} from "./selectors";
import type { ConversationFilter } from "./types";

const NOW = new Date("2026-12-30T10:00:00Z");

afterEach(() => {
  vi.useRealTimers();
});

describe("inbox mock store", () => {
  it("seeds conversations sorted by last activity with conversation and message unread units", () => {
    const state = createInboxStore(NOW).getState();
    const rows = listConversations(state, { userId: "usr_may", filter: "all", query: "" });
    expect(rows.map((r) => r.conversation.id)).toEqual([
      "conv_diana",
      "conv_ben",
      "conv_anna",
      "conv_grace",
      "conv_ethan",
      "conv_chris",
    ]);
    expect(rows.reduce((n, r) => n + r.unreadCount, 0)).toBe(5);
    expect(rows.filter((r) => r.unreadCount > 0)).toHaveLength(4);
    expect(rows.find((r) => r.conversation.id === "conv_anna")?.lastMessage?.id).toBe("msg_anna_3");
  });

  it("filters all / mine / unassigned / unread", () => {
    const state = createInboxStore(NOW).getState();
    const ids = (userId: string, filter: ConversationFilter) =>
      listConversations(state, { userId, filter, query: "" }).map((r) => r.conversation.id);
    expect(ids("usr_mei", "mine")).toEqual(["conv_diana", "conv_anna", "conv_chris"]);
    expect(ids("usr_may", "mine")).toEqual(["conv_grace"]);
    expect(ids("nobody", "mine")).toEqual([]);
    expect(ids("usr_mei", "unassigned")).toEqual(["conv_ethan"]);
    expect(ids("usr_mei", "unread")).toEqual([
      "conv_diana",
      "conv_ben",
      "conv_anna",
      "conv_ethan",
    ]);
  });

  it("searches by name and phone digits, case-insensitively", () => {
    const state = createInboxStore(NOW).getState();
    const search = (query: string) =>
      listConversations(state, { userId: "usr_mei", filter: "all", query }).map(
        (r) => r.conversation.id
      );
    expect(search("BEN")).toEqual(["conv_ben"]);
    expect(search("9456")).toEqual(["conv_ben"]);
    expect(search("+852 9123")).toEqual(["conv_anna"]);
    expect(search("zzz")).toEqual([]);
  });

  it("computes the 24-hour window from the last inbound message", () => {
    const state = createInboxStore(NOW).getState();
    expect(isWindowOpen(state, "conv_chris", NOW)).toBe(false);
    expect(isWindowOpen(state, "conv_ethan", NOW)).toBe(true);
    expect(isWindowOpen(state, "conv_ethan", new Date(NOW.getTime() + 21 * 3_600_000))).toBe(true);
    expect(isWindowOpen(state, "conv_ethan", new Date(NOW.getTime() + 22 * 3_600_000))).toBe(false);
  });

  it("clears unread when read and ignores unknown conversations", () => {
    const store = createInboxStore(NOW);
    store.actions.markRead("conv_ben");
    store.actions.markRead("conv_missing");
    expect(
      listConversations(store.getState(), { userId: "usr_mei", filter: "unread", query: "" }).map(
        (r) => r.conversation.id
      )
    ).toEqual(["conv_diana", "conv_anna", "conv_ethan"]);
  });

  it("assigns to team members (with or without a login) and unassigns", () => {
    const store = createInboxStore(NOW);
    store.actions.assignConversation("conv_ben", "staff_mei");
    expect(
      listConversations(store.getState(), { userId: "usr_mei", filter: "mine", query: "" }).map(
        (r) => r.conversation.id
      )
    ).toContain("conv_ben");
    store.actions.assignConversation("conv_ethan", "staff_ken");
    expect(
      listConversations(store.getState(), { userId: "usr_mei", filter: "unassigned", query: "" })
    ).toHaveLength(0);
    store.actions.assignConversation("conv_ethan", null);
    store.actions.assignConversation("conv_ethan", "staff_nope");
    expect(
      listConversations(store.getState(), { userId: "usr_mei", filter: "unassigned", query: "" }).map(
        (r) => r.conversation.id
      )
    ).toEqual(["conv_ethan"]);
  });

  it("adds notes with the given author and ignores blank notes", () => {
    const store = createInboxStore(NOW);
    store.actions.addNote("client_anna", "  Prefers firm pressure  ", "Mei Chan");
    store.actions.addNote("client_anna", "   ", "Mei Chan");
    const notes = getClientNotes(store.getState(), "client_anna");
    expect(notes).toHaveLength(1);
    expect(notes[0]).toMatchObject({ body: "Prefers firm pressure", authorName: "Mei Chan" });
  });

  it("sends a message optimistically and advances sent -> delivered -> read", () => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    const store = createInboxStore(NOW);
    store.actions.sendMessage("conv_anna", "  See you then  ");
    store.actions.sendMessage("conv_anna", "   ");
    const sent = store
      .getState()
      .messages.filter((m) => m.conversationId === "conv_anna" && m.direction === "outbound")
      .at(-1);
    expect(sent).toMatchObject({ body: "See you then", status: "sending", kind: "text" });
    vi.advanceTimersByTime(299);
    expect(store.getState().messages.find((m) => m.id === sent!.id)?.status).toBe("sending");
    vi.advanceTimersByTime(1);
    expect(store.getState().messages.find((m) => m.id === sent!.id)?.status).toBe("sent");
    vi.advanceTimersByTime(400);
    expect(store.getState().messages.find((m) => m.id === sent!.id)?.status).toBe("delivered");
    vi.advanceTimersByTime(600);
    expect(store.getState().messages.find((m) => m.id === sent!.id)?.status).toBe("read");
    expect(store.getState().messages.filter((m) => m.body === "See you then")).toHaveLength(1);
    store.dispose();
  });

  it("sends a rendered template even when the window is closed, ignoring unknown templates", () => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    const store = createInboxStore(NOW);
    store.actions.sendTemplate("conv_chris", "tpl_followup_zh");
    store.actions.sendTemplate("conv_chris", "tpl_missing");
    const template = store.getState().messages.filter((m) => m.kind === "template");
    expect(template).toHaveLength(1);
    expect(template[0]).toMatchObject({
      status: "sending",
      templateName: "booking_followup_zh",
      body: "Chris Wong 你好，關於你在 Serenity Massage 的預約，如有任何更改歡迎直接回覆。",
    });
    vi.advanceTimersByTime(1300);
    expect(store.getState().messages.find((m) => m.kind === "template")?.status).toBe("read");
    store.dispose();
  });

  it("retries only failed outbound messages", () => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    const store = createInboxStore(NOW);
    store.actions.retryMessage("msg_anna_3");
    expect(store.getState().messages.find((m) => m.id === "msg_anna_3")?.status).toBeNull();
    store.actions.retryMessage("msg_diana_2");
    expect(store.getState().messages.find((m) => m.id === "msg_diana_2")?.status).toBe("sending");
    store.actions.retryMessage("msg_diana_2");
    vi.advanceTimersByTime(1300);
    expect(store.getState().messages.find((m) => m.id === "msg_diana_2")?.status).toBe("read");
    store.dispose();
  });

  it("renders known template variables and leaves unknown ones untouched", () => {
    expect(
      renderTemplateBody(
        "Hi {{client.name}} at {{business.name}} {{other}}",
        "Anna Lee",
        "Serenity Massage"
      )
    ).toBe("Hi Anna Lee at Serenity Massage {{other}}");
  });
});
