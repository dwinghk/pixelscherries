export type MessageType = "user" | "agent" | "system" | "suggested";

export interface Message {
  id: string;
  type: MessageType;
  text?: string;
  time?: string;
  sender?: string;
  readBy?: string;
}

export interface Conversation {
  id: string;
  name: string;
  snippet: string;
  lastMessage: string;
  time: string;
  unread: number;
  tag?: string;
}

export const conversations: Conversation[] = [
  { id: "1", name: "Kate Halligan", snippet: "Devo Mizuhara: Lorem ipsum...", lastMessage: "Elwin Sharwil", time: "16:38PM", unread: 1, tag: "Channel name" },
  { id: "2", name: "Waiqi Karaka", snippet: "Lee Ha: Lorem ipsum lorem...", lastMessage: "Kadin Dias", time: "16:38PM", unread: 1, tag: "Channel name" },
  { id: "3", name: "Kate Halligan", snippet: "Kate Halligan: Lorem ipsum...", lastMessage: "Unassign 20d 12h", time: "16:38PM", unread: 1, tag: "Channel name" },
  { id: "4", name: "Emerson Torff", snippet: "Emerson Torff: Lorem ipsu...", lastMessage: "", time: "16:38PM", unread: 1, tag: "Channel name" },
  { id: "5", name: "James Torff", snippet: "James Torff: Lorem ipsum l...", lastMessage: "Maria Aminoff", time: "16:38PM", unread: 1, tag: "Channel name" },
  { id: "6", name: "James Dokidis", snippet: "James Dokidis: Lorem ipsu...", lastMessage: "Maria Aminoff", time: "16:38PM", unread: 1, tag: "Channel name" },
];

export const thread: Message[] = [
  { id: "m1", type: "system", text: "Ticket #728 Open by System", time: "Today" },
  { id: "m2", type: "user", text: "Hi", time: "02:40PM" },
  {
    id: "m3",
    type: "suggested",
    text: "The anniversary sales will run from December 1st to December 25th. In addition to this, every HK$1500 spent, you can also enjoy HK$20 rebate when you use the co-branded card.",
    time: "02:44PM",
  },
  { id: "m4", type: "user", text: "Can you give me the latest information about your anniversary sales? Including date, events, etc.", time: "02:46PM", readBy: "Rachel Chan" },
];