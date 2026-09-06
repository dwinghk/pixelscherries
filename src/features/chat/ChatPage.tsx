import { useState } from "react";
import {
  Search,
  Filter,
  Phone,
  MoreHorizontal,
  Check,
  Plus,
  Send,
  Smile,
  Paperclip,
  Image as ImageIcon,
  Calendar,
  Copy,
  Pencil,
  RefreshCw,
  Sparkles,
  CheckCheck,
  ChevronDown,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { conversations, thread, type Message } from "./data";
import { cn } from "@/lib/cn";

const tagStyles: Record<string, string> = {
  Interested: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  English: "bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300",
  Manager: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  "50+ Users": "bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300",
};

function ConversationItem({
  conversation,
  active,
  onSelect,
}: {
  conversation: (typeof conversations)[number];
  active: boolean;
  onSelect: () => void;
}) {
  const c = conversation;
  return (
    <button
      onClick={onSelect}
      className={cn(
        "flex w-full items-start gap-3 border-b border-sm-100 px-4 py-3 text-left transition-colors hover:bg-sm-50 dark:border-sm-800 dark:hover:bg-sm-800/40",
        active && "bg-primary-soft dark:bg-sm-800/60"
      )}
    >
      <Avatar name={c.name} status="online" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-medium text-sm-900 dark:text-sm-100">{c.name}</span>
          <span className="shrink-0 text-xs text-sm-400">{c.time}</span>
        </div>
        {c.tag && <span className="text-[11px] text-sm-400">{c.tag}</span>}
        <p className="mt-0.5 truncate text-xs text-sm-500">{c.snippet}</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="truncate text-[11px] text-sm-400">{c.lastMessage}</span>
          {c.unread > 0 && (
            <span className="inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
              {c.unread}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}

function MessageBubble({ message }: { message: Message }) {
  if (message.type === "system") {
    return (
      <div className="my-4 flex justify-center">
        <span className="rounded-full border border-sm-200 bg-sm-50 px-3 py-1 text-xs text-sm-500 dark:border-sm-700 dark:bg-sm-800">
          {message.text}
        </span>
      </div>
    );
  }

  if (message.type === "suggested") {
    return (
      <div className="my-4 max-w-md rounded-xl border border-sm-200 bg-sm-50 p-4 dark:border-sm-700 dark:bg-sm-800/50">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-sm font-medium text-sm-700 dark:text-sm-200">
            <Sparkles className="h-4 w-4 text-[var(--acc-1)]" /> Suggested Response
          </span>
          <div className="flex gap-1">
            <IconButton aria-label="Copy"><Copy className="h-4 w-4" /></IconButton>
            <IconButton aria-label="Edit"><Pencil className="h-4 w-4" /></IconButton>
          </div>
        </div>
        <p className="mt-2 text-sm text-sm-600 dark:text-sm-300">{message.text}</p>
        <div className="mt-3 flex justify-end gap-2">
          <Button variant="outline" size="sm"><RefreshCw className="h-3.5 w-3.5" /> Regenerate</Button>
          <Button size="sm">Apply</Button>
        </div>
      </div>
    );
  }

  const isUser = message.type === "user";
  return (
    <div className={cn("my-2 flex flex-col", isUser ? "items-start" : "items-end")}>
      <div
        className={cn(
          "max-w-md rounded-2xl px-4 py-2.5 text-sm",
          isUser
            ? "rounded-bl-sm bg-sm-100 text-sm-800 dark:bg-sm-800 dark:text-sm-100"
            : "rounded-br-sm bg-brand text-white"
        )}
      >
        {message.text}
      </div>
      {isUser && message.readBy && (
        <span className="mt-1 flex items-center gap-1 text-[11px] text-sm-400">
          Read by {message.readBy} · {message.time} <CheckCheck className="h-3.5 w-3.5" />
        </span>
      )}
    </div>
  );
}

export default function ChatPage() {
  const [selected, setSelected] = useState("1");
  const [input, setInput] = useState("");
  const current = conversations.find((c) => c.id === selected) ?? conversations[0];

  return (
    <div className="flex h-[calc(100vh-6.5rem)] overflow-hidden rounded-lg border border-sm-200 bg-white dark:border-sm-800 dark:bg-sm-900">
      {/* Conversation list */}
      <aside className="flex w-72 shrink-0 flex-col border-r border-sm-200 dark:border-sm-800">
        <div className="px-3 pt-3">
          <Tabs defaultValue="all">
            <TabsList className="w-full">
              <TabsTrigger value="all" className="flex-1">All</TabsTrigger>
              <TabsTrigger value="open" className="flex-1">Open</TabsTrigger>
              <TabsTrigger value="closed" className="flex-1">Closed</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="relative p-3">
          <Search className="absolute left-5 top-1/2 h-4 w-4 -translate-y-1/2 text-sm-400" />
          <Input className="pl-8" placeholder="Search conversations…" />
        </div>
        <div className="flex items-center justify-between border-b border-sm-100 px-4 py-2 text-xs text-sm-400 dark:border-sm-800">
          <span className="font-medium text-sm-500">Last message</span>
          <Filter className="h-3.5 w-3.5" />
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((c) => (
            <ConversationItem key={c.id} conversation={c} active={c.id === selected} onSelect={() => setSelected(c.id)} />
          ))}
        </div>
      </aside>

      {/* Thread */}
      <section className="flex min-w-0 flex-1 flex-col">
        <header className="flex flex-wrap items-center gap-3 border-b border-sm-200 px-4 py-3 dark:border-sm-800">
          <Avatar name={current.name} status="online" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-sm-900 dark:text-sm-100">{current.name}</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {["Interested", "English", "Manager", "50+ Users"].map((t) => (
                <span key={t} className={cn("rounded-md px-1.5 py-0.5 text-[11px] font-medium", tagStyles[t])}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="ml-auto flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Avatar name="Rachel Chan" size="sm" /> Rachel Chan <ChevronDown className="h-3.5 w-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Rachel Chan</DropdownMenuItem>
                <DropdownMenuItem>Unassign</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <IconButton aria-label="Call"><Phone className="h-4 w-4" /></IconButton>
            <IconButton aria-label="More"><MoreHorizontal className="h-4 w-4" /></IconButton>
            <IconButton aria-label="Resolve"><Check className="h-4 w-4" /></IconButton>
            <IconButton aria-label="Add"><Plus className="h-4 w-4" /></IconButton>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6">
          {thread.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
        </div>

        <div className="border-t border-sm-200 p-3 dark:border-sm-800">
          <div className="flex items-end gap-2 rounded-xl border border-sm-200 p-2 dark:border-sm-700">
            <div className="flex items-center gap-1">
              <IconButton aria-label="Emoji"><Smile className="h-4 w-4" /></IconButton>
              <IconButton aria-label="Attach"><Paperclip className="h-4 w-4" /></IconButton>
              <IconButton aria-label="Image"><ImageIcon className="h-4 w-4" /></IconButton>
              <IconButton aria-label="Schedule"><Calendar className="h-4 w-4" /></IconButton>
            </div>
            <Input
              className="flex-1 border-none shadow-none focus:outline-none"
              placeholder="Type a message…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <IconButton aria-label="Send" className="bg-brand text-white hover:bg-brand/90">
              <Send className="h-4 w-4" />
            </IconButton>
          </div>
        </div>
      </section>

      {/* Details */}
      <aside className="hidden w-72 shrink-0 flex-col border-l border-sm-200 dark:border-sm-800 lg:flex">
        <div className="border-b border-sm-200 px-5 py-4 dark:border-sm-800">
          <p className="text-xs font-semibold uppercase tracking-wide text-sm-400">ID</p>
          <p className="mt-1 text-sm font-medium text-sm-900 dark:text-sm-100">#728</p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-sm-400">General</p>
          <dl className="mt-3 space-y-4">
            <div>
              <dt className="text-xs text-sm-400">Client's Status</dt>
              <dd className="mt-1 flex items-center justify-between text-sm font-medium text-sm-800 dark:text-sm-200">
                Qualification <ChevronDown className="h-4 w-4 text-sm-400" />
              </dd>
            </div>
            <div>
              <dt className="text-xs text-sm-400">Company Name</dt>
              <dd className="mt-1 text-sm font-medium text-sm-800 dark:text-sm-200">imbée</dd>
            </div>
            <div>
              <dt className="text-xs text-sm-400">Company Size</dt>
              <dd className="mt-1 flex items-center justify-between text-sm font-medium text-sm-800 dark:text-sm-200">
                20-30 <ChevronDown className="h-4 w-4 text-sm-400" />
              </dd>
            </div>
            <div>
              <dt className="text-xs text-sm-400">Where did you hear about us?</dt>
              <dd className="mt-1 text-sm font-medium text-sm-800 dark:text-sm-200">Facebook</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
}