export type MessageStatus = "sending" | "sent" | "delivered" | "read" | "failed";
export type MessageKind = "text" | "template";
export type MessageDirection = "inbound" | "outbound";
export type ConversationFilter = "all" | "mine" | "unassigned" | "unread";
export type ClientBookingStatus = "confirmed" | "completed";

export interface TeamMember {
  id: string;
  name: string;
  userId: string | null;
}

export interface Client {
  id: string;
  name: string;
  phone: string;
  tags: string[];
  whatsappOptIn: boolean;
  visitCount: number;
  lastVisitAt: string | null;
}

export interface ClientNote {
  id: string;
  clientId: string;
  authorName: string;
  createdAt: string;
  body: string;
}

export interface ClientBooking {
  id: string;
  clientId: string;
  startsAt: string;
  serviceName: string;
  staffName: string;
  status: ClientBookingStatus;
}

export interface Conversation {
  id: string;
  clientId: string;
  assigneeId: string | null;
  unreadCount: number;
}

export interface Message {
  id: string;
  conversationId: string;
  direction: MessageDirection;
  kind: MessageKind;
  body: string;
  createdAt: string;
  status: MessageStatus | null;
  templateName?: string;
}

export interface ApprovedTemplate {
  id: string;
  name: string;
  language: "en" | "zh";
  body: string;
}

export interface ConversationListRow {
  conversation: Conversation;
  client: Client;
  assignee: TeamMember | null;
  lastMessage: Message | null;
  unreadCount: number;
}

export interface InboxState {
  businessName: string;
  teamMembers: TeamMember[];
  clients: Client[];
  conversations: Conversation[];
  messages: Message[];
  notes: ClientNote[];
  bookings: ClientBooking[];
  templates: ApprovedTemplate[];
}

export interface InboxActions {
  sendMessage(conversationId: string, body: string): void;
  sendTemplate(conversationId: string, templateId: string): void;
  retryMessage(messageId: string): void;
  markRead(conversationId: string): void;
  assignConversation(conversationId: string, assigneeId: string | null): void;
  addNote(clientId: string, body: string, authorName: string): void;
}

export interface InboxStore {
  getState(): InboxState;
  subscribe(listener: () => void): () => void;
  actions: InboxActions;
  dispose(): void;
}
