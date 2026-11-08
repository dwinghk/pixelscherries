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
  ArrowLeft,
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
  Interested: "bg-success-soft text-success-foreground",
  English: "bg-info-soft text-info-foreground",
  Manager: "bg-info-soft text-info-foreground",
  "50+ Users": "bg-warning-soft text-warning-foreground",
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
        "flex w-full items-start gap-3 border-b border-border px-4 py-3 text-start transition-colors hover:bg-surface-subtle",
        active && "bg-primary-soft"
      )}
    >
      <Avatar name={c.name} status="online" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-sm font-medium text-foreground">{c.name}</span>
          <span className="shrink-0 text-xs text-subtle-foreground">{c.time}</span>
        </div>
        {c.tag && <span className="ui-micro text-subtle-foreground">{c.tag}</span>}
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{c.snippet}</p>
        <div className="mt-1 flex items-center justify-between gap-2">
          <span className="truncate ui-micro text-subtle-foreground">{c.lastMessage}</span>
          {c.unread > 0 && (
            <span className="inline-flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-brand px-1 ui-micro font-semibold text-primary-foreground">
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
        <span className="rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs text-muted-foreground">
          {message.text}
        </span>
      </div>
    );
  }

  if (message.type === "suggested") {
    return (
      <div className="my-4 max-w-md rounded-xl border border-border bg-surface-subtle p-4">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-sm font-medium text-foreground">
            <Sparkles className="size-4 text-primary-text" /> Suggested Response
          </span>
          <div className="flex gap-1">
            <IconButton aria-label="Copy"><Copy className="size-4" /></IconButton>
            <IconButton aria-label="Edit"><Pencil className="size-4" /></IconButton>
          </div>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{message.text}</p>
        <div className="mt-3 flex justify-end gap-2">
          <Button variant="outline" size="sm"><RefreshCw className="size-3.5" /> Regenerate</Button>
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
            ? "rounded-bl-sm bg-surface-muted text-foreground"
            : "rounded-br-sm bg-brand text-primary-foreground"
        )}
      >
        {message.text}
      </div>
      {isUser && message.readBy && (
        <span className="mt-1 flex items-center gap-1 ui-micro text-subtle-foreground">
          Read by {message.readBy} · {message.time} <CheckCheck className="size-3.5" />
        </span>
      )}
    </div>
  );
}

export default function ChatPage() {
  const [selected, setSelected] = useState("1");
  const [showThread, setShowThread] = useState(false);
  const [input, setInput] = useState("");
  const current = conversations.find((c) => c.id === selected) ?? conversations[0];

  return (
    <div className="flex h-[calc(100dvh_-_6.5rem_-_env(safe-area-inset-top)_-_env(safe-area-inset-bottom))] overflow-hidden rounded-lg border border-border bg-surface">
      {/* Conversation list */}
      <aside
        className={cn(
          "w-full shrink-0 flex-col border-e border-border lg:flex lg:w-72",
          showThread ? "hidden" : "flex"
        )}
      >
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
          <Search className="absolute start-5 top-1/2 size-4 -translate-y-1/2 text-subtle-foreground" />
          <Input className="ps-8" placeholder="Search conversations…" />
        </div>
        <div className="flex items-center justify-between border-b border-border px-4 py-2 text-xs text-subtle-foreground">
          <span className="font-medium text-muted-foreground">Last message</span>
          <Filter className="size-3.5" />
        </div>
        <div className="flex-1 overflow-y-auto">
          {conversations.map((c) => (
            <ConversationItem
              key={c.id}
              conversation={c}
              active={c.id === selected}
              onSelect={() => {
                setSelected(c.id);
                setShowThread(true);
              }}
            />
          ))}
        </div>
      </aside>

      {/* Thread */}
      <section className={cn("min-w-0 flex-1 flex-col", showThread ? "flex" : "hidden lg:flex")}>
        <header className="flex flex-wrap items-center gap-3 border-b border-border px-4 py-3">
          <IconButton aria-label="Back to conversations" className="lg:hidden" onClick={() => setShowThread(false)}>
            <ArrowLeft className="size-4 rtl:rotate-180" />
          </IconButton>
          <Avatar name={current.name} status="online" />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">{current.name}</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {["Interested", "English", "Manager", "50+ Users"].map((t) => (
                <span key={t} className={cn("rounded-md px-1.5 py-0.5 ui-micro font-medium", tagStyles[t])}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="ms-auto flex items-center gap-1">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  <Avatar name="Rachel Chan" size="sm" /> Rachel Chan <ChevronDown className="size-3.5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Rachel Chan</DropdownMenuItem>
                <DropdownMenuItem>Unassign</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <IconButton aria-label="Call"><Phone className="size-4" /></IconButton>
            <IconButton aria-label="More"><MoreHorizontal className="size-4" /></IconButton>
            <IconButton aria-label="Resolve"><Check className="size-4" /></IconButton>
            <IconButton aria-label="Add"><Plus className="size-4" /></IconButton>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-3 md:p-6">
          {thread.map((m) => (
            <MessageBubble key={m.id} message={m} />
          ))}
        </div>

        <div className="border-t border-border p-3">
          <div className="flex items-end gap-2 rounded-xl border border-border p-2">
            <div className="flex items-center gap-1">
              <IconButton aria-label="Emoji"><Smile className="size-4" /></IconButton>
              <IconButton aria-label="Attach"><Paperclip className="size-4" /></IconButton>
              <IconButton aria-label="Image" className="hidden sm:inline-flex"><ImageIcon className="size-4" /></IconButton>
              <IconButton aria-label="Schedule" className="hidden sm:inline-flex"><Calendar className="size-4" /></IconButton>
            </div>
            <Input
              className="flex-1 border-none shadow-none focus:outline-none"
              placeholder="Type a message…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <IconButton aria-label="Send" className="bg-brand text-primary-foreground hover:brightness-110">
              <Send className="size-4 rtl:-scale-x-100" />
            </IconButton>
          </div>
        </div>
      </section>

      {/* Details */}
      <aside className="hidden w-72 shrink-0 flex-col border-s border-border xl:flex">
        <div className="border-b border-border px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-subtle-foreground">ID</p>
          <p className="mt-1 text-sm font-medium text-foreground">#728</p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-subtle-foreground">General</p>
          <dl className="mt-3 space-y-4">
            <div>
              <dt className="text-xs text-subtle-foreground">Client's Status</dt>
              <dd className="mt-1 flex items-center justify-between text-sm font-medium text-foreground">
                Qualification <ChevronDown className="size-4 text-subtle-foreground" />
              </dd>
            </div>
            <div>
              <dt className="text-xs text-subtle-foreground">Company Name</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">imbée</dd>
            </div>
            <div>
              <dt className="text-xs text-subtle-foreground">Company Size</dt>
              <dd className="mt-1 flex items-center justify-between text-sm font-medium text-foreground">
                20-30 <ChevronDown className="size-4 text-subtle-foreground" />
              </dd>
            </div>
            <div>
              <dt className="text-xs text-subtle-foreground">Where did you hear about us?</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">Facebook</dd>
            </div>
          </dl>
        </div>
      </aside>
    </div>
  );
}