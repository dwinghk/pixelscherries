import { INBOX_BUSINESS_NAME, renderTemplateBody } from "./selectors";
import type {
  ApprovedTemplate,
  Client,
  ClientBooking,
  Conversation,
  InboxActions,
  InboxState,
  InboxStore,
  Message,
  MessageStatus,
  TeamMember,
} from "./types";

export const MESSAGE_STATUS_DELAYS = { sent: 300, delivered: 700, read: 1300 } as const;

interface ClientSeed {
  id: string;
  name: string;
  phone: string;
  tags: string[];
  whatsappOptIn: boolean;
  visitCount: number;
  /** Days before today of the most recent completed visit (ignored when completedToday). */
  lastVisitDaysAgo: number;
  completedToday: boolean;
  serviceName: string;
  staffName: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  { id: "staff_mei", name: "Mei Chan", userId: "usr_mei" },
  { id: "staff_ken", name: "Ken Ng", userId: null },
  { id: "staff_may", name: "May Wong", userId: "usr_may" },
];

const CLIENT_SEEDS: ClientSeed[] = [
  {
    id: "client_anna",
    name: "Anna Lee",
    phone: "+852 9123 4567",
    tags: ["VIP"],
    whatsappOptIn: true,
    visitCount: 6,
    lastVisitDaysAgo: 12,
    completedToday: false,
    serviceName: "60-min Deep Tissue",
    staffName: "Mei Chan",
  },
  {
    id: "client_ben",
    name: "Ben Chan",
    phone: "+852 9456 7890",
    tags: [],
    whatsappOptIn: true,
    visitCount: 3,
    lastVisitDaysAgo: 5,
    completedToday: false,
    serviceName: "60-min Swedish",
    staffName: "Ken Ng",
  },
  {
    id: "client_chris",
    name: "Chris Wong",
    phone: "+852 9788 1122",
    tags: ["Returning"],
    whatsappOptIn: true,
    visitCount: 4,
    lastVisitDaysAgo: 9,
    completedToday: true,
    serviceName: "90-min Aromatherapy",
    staffName: "Mei Chan",
  },
  {
    id: "client_diana",
    name: "Diana Ho",
    phone: "+852 9011 2233",
    tags: ["New"],
    whatsappOptIn: true,
    visitCount: 2,
    lastVisitDaysAgo: 30,
    completedToday: false,
    serviceName: "60-min Swedish",
    staffName: "Mei Chan",
  },
  {
    id: "client_ethan",
    name: "Ethan Lam",
    phone: "+852 9345 6677",
    tags: [],
    whatsappOptIn: false,
    visitCount: 1,
    lastVisitDaysAgo: 40,
    completedToday: false,
    serviceName: "90-min Aromatherapy",
    staffName: "Ken Ng",
  },
  {
    id: "client_grace",
    name: "Grace Tam",
    phone: "+852 9880 4455",
    tags: ["VIP"],
    whatsappOptIn: true,
    visitCount: 5,
    lastVisitDaysAgo: 7,
    completedToday: false,
    serviceName: "60-min Deep Tissue",
    staffName: "Mei Chan",
  },
];

const TEMPLATES: ApprovedTemplate[] = [
  {
    id: "tpl_followup",
    name: "booking_followup",
    language: "en",
    body: "Hi {{client.name}}, following up on your booking at {{business.name}}. Reply here if you need any changes.",
  },
  {
    id: "tpl_aftercare",
    name: "aftercare_reminder",
    language: "en",
    body: "Hi {{client.name}}, we hope you enjoyed your visit to {{business.name}}. Reply here if you have any questions.",
  },
  {
    id: "tpl_followup_zh",
    name: "booking_followup_zh",
    language: "zh",
    body: "{{client.name}} 你好，關於你在 {{business.name}} 的預約，如有任何更改歡迎直接回覆。",
  },
];

function shopDateParts(now: Date): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Hong_Kong",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? "0");
  return { year: pick("year"), month: pick("month"), day: pick("day") };
}

/** Builds a UTC instant for a shop-local wall-clock time in Hong Kong (UTC+8, no DST). */
function shopTime(now: Date, dayOffset: number, hour: number, minute = 0): Date {
  const { year, month, day } = shopDateParts(now);
  return new Date(Date.UTC(year, month - 1, day + dayOffset, hour - 8, minute));
}

function minutesAgo(now: Date, minutes: number): string {
  return new Date(now.getTime() - minutes * 60_000).toISOString();
}

function buildBookings(now: Date): ClientBooking[] {
  const bookings: ClientBooking[] = [];

  for (const seed of CLIENT_SEEDS) {
    const pastCount = seed.visitCount - (seed.completedToday ? 1 : 0);
    for (let index = 0; index < pastCount; index += 1) {
      bookings.push({
        id: `bk_${seed.id}_past_${index + 1}`,
        clientId: seed.id,
        startsAt: shopTime(now, -(seed.lastVisitDaysAgo + index * 14), 15).toISOString(),
        serviceName: seed.serviceName,
        staffName: seed.staffName,
        status: "completed",
      });
    }
  }

  bookings.push(
    {
      id: "bk_anna_today",
      clientId: "client_anna",
      startsAt: shopTime(now, 0, 10, 0).toISOString(),
      serviceName: "60-min Deep Tissue",
      staffName: "Mei Chan",
      status: "confirmed",
    },
    {
      id: "bk_chris_today",
      clientId: "client_chris",
      startsAt: shopTime(now, 0, 11, 30).toISOString(),
      serviceName: "90-min Aromatherapy",
      staffName: "Mei Chan",
      status: "completed",
    },
    {
      id: "bk_ben_today",
      clientId: "client_ben",
      startsAt: shopTime(now, 0, 14, 0).toISOString(),
      serviceName: "60-min Swedish",
      staffName: "Ken Ng",
      status: "confirmed",
    },
    {
      id: "bk_anna_next",
      clientId: "client_anna",
      startsAt: shopTime(now, 3, 15, 0).toISOString(),
      serviceName: "60-min Deep Tissue",
      staffName: "Mei Chan",
      status: "confirmed",
    },
    {
      id: "bk_ben_next",
      clientId: "client_ben",
      startsAt: shopTime(now, 7, 15, 0).toISOString(),
      serviceName: "60-min Swedish",
      staffName: "Ken Ng",
      status: "confirmed",
    },
    {
      id: "bk_grace_next",
      clientId: "client_grace",
      startsAt: shopTime(now, 5, 15, 0).toISOString(),
      serviceName: "60-min Deep Tissue",
      staffName: "Mei Chan",
      status: "confirmed",
    }
  );

  return bookings;
}

function buildClients(bookings: ClientBooking[]): Client[] {
  return CLIENT_SEEDS.map((seed) => {
    const lastCompleted = bookings
      .filter((booking) => booking.clientId === seed.id && booking.status === "completed")
      .sort((a, b) => Date.parse(b.startsAt) - Date.parse(a.startsAt))[0];
    return {
      id: seed.id,
      name: seed.name,
      phone: seed.phone,
      tags: seed.tags,
      whatsappOptIn: seed.whatsappOptIn,
      visitCount: seed.visitCount,
      lastVisitAt: lastCompleted?.startsAt ?? null,
    };
  });
}

function buildMessages(now: Date): Message[] {
  return [
    {
      id: "msg_anna_1",
      conversationId: "conv_anna",
      direction: "inbound",
      kind: "text",
      body: "Hi, do you have anything on Friday afternoon?",
      createdAt: minutesAgo(now, 26 * 60),
      status: null,
    },
    {
      id: "msg_anna_2",
      conversationId: "conv_anna",
      direction: "outbound",
      kind: "text",
      body: "Yes — we have 2pm and 4pm with Mei. Shall I send you a booking link?",
      createdAt: minutesAgo(now, 25 * 60),
      status: "read",
    },
    {
      id: "msg_anna_3",
      conversationId: "conv_anna",
      direction: "inbound",
      kind: "text",
      body: "Is 3pm still available for a 60-minute deep tissue?",
      createdAt: minutesAgo(now, 20),
      status: null,
    },
    {
      id: "msg_ben_1",
      conversationId: "conv_ben",
      direction: "inbound",
      kind: "text",
      body: "Hi, can I book a 60-minute Swedish massage today at 2pm?",
      createdAt: minutesAgo(now, 120),
      status: null,
    },
    {
      id: "msg_ben_2",
      conversationId: "conv_ben",
      direction: "outbound",
      kind: "text",
      body: "Yes, 2pm with Ken is available — I'll send the confirmation link.",
      createdAt: minutesAgo(now, 110),
      status: "read",
    },
    {
      id: "msg_ben_3",
      conversationId: "conv_ben",
      direction: "inbound",
      kind: "text",
      body: "Great, thank you! Here's the map link: https://maps.example.com/serenity-massage-central-location-very-long-path-without-spaces-1234567890",
      createdAt: minutesAgo(now, 25),
      status: null,
    },
    {
      id: "msg_ben_4",
      conversationId: "conv_ben",
      direction: "inbound",
      kind: "text",
      body: "Also, do you have parking nearby?",
      createdAt: minutesAgo(now, 15),
      status: null,
    },
    {
      id: "msg_chris_1",
      conversationId: "conv_chris",
      direction: "inbound",
      kind: "text",
      body: "Can I change my appointment to next week?",
      createdAt: minutesAgo(now, 31 * 60),
      status: null,
    },
    {
      id: "msg_chris_2",
      conversationId: "conv_chris",
      direction: "outbound",
      kind: "text",
      body: "Of course — let me check availability and get back to you.",
      createdAt: minutesAgo(now, 30 * 60),
      status: "read",
    },
    {
      id: "msg_diana_1",
      conversationId: "conv_diana",
      direction: "inbound",
      kind: "text",
      body: "Hi, I'd like to book the 60-minute Swedish massage.",
      createdAt: minutesAgo(now, 120),
      status: null,
    },
    {
      id: "msg_diana_2",
      conversationId: "conv_diana",
      direction: "outbound",
      kind: "text",
      body: "Hi Diana, I'll check Mei's availability and send you a link.",
      createdAt: minutesAgo(now, 45),
      status: "failed",
    },
    {
      id: "msg_diana_3",
      conversationId: "conv_diana",
      direction: "inbound",
      kind: "text",
      body: "Hello? Is it still available?",
      createdAt: minutesAgo(now, 5),
      status: null,
    },
    {
      id: "msg_ethan_1",
      conversationId: "conv_ethan",
      direction: "inbound",
      kind: "text",
      body: "Do you offer aromatherapy on Sunday?",
      createdAt: minutesAgo(now, 180),
      status: null,
    },
    {
      id: "msg_grace_1",
      conversationId: "conv_grace",
      direction: "inbound",
      kind: "text",
      body: "Thanks for today's session — my shoulder feels much better.",
      createdAt: minutesAgo(now, 120),
      status: null,
    },
    {
      id: "msg_grace_2",
      conversationId: "conv_grace",
      direction: "outbound",
      kind: "text",
      body: "That's wonderful to hear, Grace. See you next time!",
      createdAt: minutesAgo(now, 60),
      status: "read",
    },
  ];
}

const CONVERSATIONS: Conversation[] = [
  { id: "conv_anna", clientId: "client_anna", assigneeId: "staff_mei", unreadCount: 1 },
  { id: "conv_ben", clientId: "client_ben", assigneeId: "staff_ken", unreadCount: 2 },
  { id: "conv_chris", clientId: "client_chris", assigneeId: "staff_mei", unreadCount: 0 },
  { id: "conv_diana", clientId: "client_diana", assigneeId: "staff_mei", unreadCount: 1 },
  { id: "conv_ethan", clientId: "client_ethan", assigneeId: null, unreadCount: 1 },
  { id: "conv_grace", clientId: "client_grace", assigneeId: "staff_may", unreadCount: 0 },
];

function buildInitialState(now: Date): InboxState {
  const bookings = buildBookings(now);
  return {
    businessName: INBOX_BUSINESS_NAME,
    teamMembers: TEAM_MEMBERS,
    clients: buildClients(bookings),
    conversations: CONVERSATIONS,
    messages: buildMessages(now),
    notes: [],
    bookings,
    templates: TEMPLATES,
  };
}

export function createInboxStore(now: Date = new Date()): InboxStore {
  let state = buildInitialState(now);
  const listeners = new Set<() => void>();
  const timers = new Set<ReturnType<typeof setTimeout>>();
  let localMessageCounter = 0;
  let localNoteCounter = 0;

  const emit = () => {
    for (const listener of listeners) listener();
  };

  const setState = (next: InboxState) => {
    state = next;
    emit();
  };

  const scheduleStatus = (messageId: string) => {
    const later = (status: MessageStatus, delay: number) => {
      const timer = setTimeout(() => {
        timers.delete(timer);
        const index = state.messages.findIndex((message) => message.id === messageId);
        if (index === -1) return;
        const messages = state.messages.slice();
        messages[index] = { ...messages[index], status };
        setState({ ...state, messages });
      }, delay);
      timers.add(timer);
    };
    later("sent", MESSAGE_STATUS_DELAYS.sent);
    later("delivered", MESSAGE_STATUS_DELAYS.delivered);
    later("read", MESSAGE_STATUS_DELAYS.read);
  };

  const actions: InboxActions = {
    sendMessage(conversationId, body) {
      const trimmed = body.trim();
      if (!trimmed) return;
      if (!state.conversations.some((conversation) => conversation.id === conversationId)) return;
      const id = `msg_local_${(localMessageCounter += 1)}`;
      const message: Message = {
        id,
        conversationId,
        direction: "outbound",
        kind: "text",
        body: trimmed,
        createdAt: new Date().toISOString(),
        status: "sending",
      };
      setState({ ...state, messages: [...state.messages, message] });
      scheduleStatus(id);
    },

    sendTemplate(conversationId, templateId) {
      const conversation = state.conversations.find((item) => item.id === conversationId);
      const template = state.templates.find((item) => item.id === templateId);
      if (!conversation || !template) return;
      const client = state.clients.find((item) => item.id === conversation.clientId);
      if (!client) return;
      const id = `msg_local_${(localMessageCounter += 1)}`;
      const message: Message = {
        id,
        conversationId,
        direction: "outbound",
        kind: "template",
        body: renderTemplateBody(template.body, client.name, state.businessName),
        createdAt: new Date().toISOString(),
        status: "sending",
        templateName: template.name,
      };
      setState({ ...state, messages: [...state.messages, message] });
      scheduleStatus(id);
    },

    retryMessage(messageId) {
      const target = state.messages.find((message) => message.id === messageId);
      if (!target || target.direction !== "outbound" || target.status !== "failed") return;
      const messages = state.messages.map((message) =>
        message.id === messageId ? { ...message, status: "sending" as const } : message
      );
      setState({ ...state, messages });
      scheduleStatus(messageId);
    },

    markRead(conversationId) {
      const target = state.conversations.find((conversation) => conversation.id === conversationId);
      if (!target || target.unreadCount === 0) return;
      const conversations = state.conversations.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, unreadCount: 0 } : conversation
      );
      setState({ ...state, conversations });
    },

    assignConversation(conversationId, assigneeId) {
      const target = state.conversations.find((conversation) => conversation.id === conversationId);
      if (!target) return;
      if (assigneeId !== null && !state.teamMembers.some((member) => member.id === assigneeId)) return;
      if (target.assigneeId === assigneeId) return;
      const conversations = state.conversations.map((conversation) =>
        conversation.id === conversationId ? { ...conversation, assigneeId } : conversation
      );
      setState({ ...state, conversations });
    },

    addNote(clientId, body, authorName) {
      const trimmed = body.trim();
      if (!trimmed) return;
      if (!state.clients.some((client) => client.id === clientId)) return;
      const note = {
        id: `note_local_${(localNoteCounter += 1)}`,
        clientId,
        authorName,
        createdAt: new Date().toISOString(),
        body: trimmed,
      };
      setState({ ...state, notes: [...state.notes, note] });
    },
  };

  return {
    getState: () => state,
    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    actions,
    dispose() {
      for (const timer of timers) clearTimeout(timer);
      timers.clear();
    },
  };
}
