import type {
  Client,
  ClientBooking,
  ClientNote,
  Conversation,
  ConversationFilter,
  ConversationListRow,
  InboxState,
  Message,
  TeamMember,
} from "./types";

export const INBOX_BUSINESS_NAME = "Serenity Massage";

const WINDOW_MS = 24 * 3_600_000;

export function getConversation(state: InboxState, id: string): Conversation | null {
  return state.conversations.find((conversation) => conversation.id === id) ?? null;
}

export function getClient(state: InboxState, id: string): Client | null {
  return state.clients.find((client) => client.id === id) ?? null;
}

export function getAssignee(state: InboxState, assigneeId: string | null): TeamMember | null {
  if (!assigneeId) return null;
  return state.teamMembers.find((member) => member.id === assigneeId) ?? null;
}

export function getMessages(state: InboxState, conversationId: string): Message[] {
  return state.messages
    .filter((message) => message.conversationId === conversationId)
    .slice()
    .sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
}

export function getLastInboundAt(state: InboxState, conversationId: string): string | null {
  let latest: string | null = null;
  let latestTime = Number.NEGATIVE_INFINITY;
  for (const message of state.messages) {
    if (message.conversationId !== conversationId || message.direction !== "inbound") continue;
    const time = Date.parse(message.createdAt);
    if (time > latestTime) {
      latest = message.createdAt;
      latestTime = time;
    }
  }
  return latest;
}

export function isWindowOpen(state: InboxState, conversationId: string, now: Date): boolean {
  const lastInbound = getLastInboundAt(state, conversationId);
  if (!lastInbound) return false;
  return now.getTime() - Date.parse(lastInbound) <= WINDOW_MS;
}

function matchesQuery(row: ConversationListRow, query: string): boolean {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return true;
  if (row.client.name.toLowerCase().includes(normalized)) return true;
  const digits = normalized.replace(/\D/g, "");
  if (!digits) return false;
  return row.client.phone.replace(/\D/g, "").includes(digits);
}

function lastMessageFor(state: InboxState, conversationId: string): Message | null {
  let latest: Message | null = null;
  let latestTime = Number.NEGATIVE_INFINITY;
  for (const message of state.messages) {
    if (message.conversationId !== conversationId) continue;
    const time = Date.parse(message.createdAt);
    if (time >= latestTime) {
      latest = message;
      latestTime = time;
    }
  }
  return latest;
}

export function listConversations(
  state: InboxState,
  options: { userId: string | null; filter: ConversationFilter; query: string }
): ConversationListRow[] {
  const owner = options.userId
    ? state.teamMembers.find((member) => member.userId === options.userId) ?? null
    : null;

  const rows: ConversationListRow[] = [];
  for (const conversation of state.conversations) {
    const client = getClient(state, conversation.clientId);
    if (!client) continue;
    rows.push({
      conversation,
      client,
      assignee: getAssignee(state, conversation.assigneeId),
      lastMessage: lastMessageFor(state, conversation.id),
      unreadCount: conversation.unreadCount,
    });
  }

  const filtered = rows.filter((row) => {
    const { conversation, unreadCount } = row;
    switch (options.filter) {
      case "mine":
        return owner !== null && conversation.assigneeId === owner.id;
      case "unassigned":
        return conversation.assigneeId === null;
      case "unread":
        return unreadCount > 0;
      default:
        return true;
    }
  });

  return filtered
    .filter((row) => matchesQuery(row, options.query))
    .sort((a, b) => {
      const aTime = a.lastMessage ? Date.parse(a.lastMessage.createdAt) : Number.NEGATIVE_INFINITY;
      const bTime = b.lastMessage ? Date.parse(b.lastMessage.createdAt) : Number.NEGATIVE_INFINITY;
      return bTime - aTime;
    });
}

export function getNextAppointment(
  state: InboxState,
  clientId: string,
  now: Date
): ClientBooking | null {
  return (
    state.bookings
      .filter(
        (booking) =>
          booking.clientId === clientId &&
          booking.status === "confirmed" &&
          Date.parse(booking.startsAt) >= now.getTime()
      )
      .sort((a, b) => Date.parse(a.startsAt) - Date.parse(b.startsAt))[0] ?? null
  );
}

export function getClientBookings(state: InboxState, clientId: string): ClientBooking[] {
  return state.bookings
    .filter((booking) => booking.clientId === clientId)
    .slice()
    .sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt));
}

export function getClientNotes(state: InboxState, clientId: string): ClientNote[] {
  return state.notes
    .filter((note) => note.clientId === clientId)
    .slice()
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export function renderTemplateBody(
  body: string,
  clientName: string,
  businessName: string
): string {
  return body
    .replaceAll("{{client.name}}", clientName)
    .replaceAll("{{business.name}}", businessName);
}
