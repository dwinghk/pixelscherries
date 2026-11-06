import { useEffect, useRef, useState } from "react";
import {
  DndContext,
  PointerSensor,
  closestCorners,
  useSensor,
  useSensors,
  useDroppable,
  type DragEndEvent,
  type DragStartEvent,
} from "@dnd-kit/core";
import { SortableContext, useSortable, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  Bug,
  Check,
  ChevronsUpDown,
  Circle,
  Equal,
  MoreHorizontal,
  Paperclip,
  Pencil,
  Plus,
  SquareCheckBig,
  UserRound,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/cn";
import {
  initialColumns,
  members,
  moveIssue,
  type Attachment,
  type ColumnData,
  type ColumnId,
  type Comment,
  type Issue,
  type IssuePriority,
  type IssueType,
} from "./data";

const typeIcon: Record<IssueType, { icon: typeof Bug; className: string }> = {
  bug: { icon: Bug, className: "text-red-500" },
  task: { icon: SquareCheckBig, className: "text-sky-500" },
  story: { icon: Bookmark, className: "text-green-500" },
};

const priorityIcon: Record<IssuePriority, { icon: typeof Equal; className: string; label: string }> = {
  high: { icon: ArrowUp, className: "text-red-500", label: "High priority" },
  medium: { icon: Equal, className: "text-amber-500", label: "Medium priority" },
  low: { icon: ArrowDown, className: "text-sky-500", label: "Low priority" },
};

const priorityText: Record<IssuePriority, string> = { high: "High", medium: "Medium", low: "Low" };
const typeText: Record<IssueType, string> = { bug: "Bug", task: "Task", story: "Story" };

function formatSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const quickReplies = ["🎉 Looks good!", "✋ Need help?", "⛔ This is blocked...", "🔍 Can you clarify...?"];

const activityTabs = [
  { id: "all", label: "All" },
  { id: "comments", label: "Comments" },
  { id: "history", label: "History" },
  { id: "worklog", label: "Work log" },
] as const;

type ActivityTab = (typeof activityTabs)[number]["id"];

function AssigneeAvatar({ name }: { name: string }) {
  if (name) return <Avatar name={name} size="sm" />;
  return (
    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sm-100 text-sm-400 dark:bg-sm-800">
      <UserRound className="h-4 w-4" />
    </span>
  );
}

function statusForColumn(columnId: ColumnId) {
  if (columnId === "done") return { icon: Check, className: "text-green-600", label: "Done" };
  if (columnId === "todo") return { icon: Circle, className: "text-sm-400", label: "To do" };
  return { icon: Equal, className: "text-amber-500", label: "In progress" };
}

function IssueCard({
  issue,
  columnId,
  active,
  onEdit,
}: {
  issue: Issue;
  columnId: ColumnId;
  active: boolean;
  onEdit: (issue: Issue) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: issue.id });
  const style = { transform: CSS.Transform.toString(transform), transition };
  const Type = typeIcon[issue.type];
  const Priority = priorityIcon[issue.priority];
  const Status = statusForColumn(columnId);

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={cn(
        "group relative cursor-grab rounded-xl border border-sm-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-card dark:border-sm-700 dark:bg-sm-900",
        isDragging && "opacity-60",
        active && "ring-2 ring-[var(--acc-1)]"
      )}
    >
      <button
        type="button"
        aria-label="Edit issue"
        title="Edit issue"
        onPointerDown={(event) => event.stopPropagation()}
        onClick={(event) => {
          event.stopPropagation();
          onEdit(issue);
        }}
        className="absolute right-2 top-2 rounded-md p-1 text-sm-400 opacity-0 transition-opacity hover:bg-sm-100 hover:text-sm-600 focus-visible:opacity-100 group-hover:opacity-100 dark:hover:bg-sm-800 dark:hover:text-sm-200"
      >
        <Pencil className="h-4 w-4" />
      </button>
      <p className="line-clamp-2 pr-8 text-sm font-medium text-sm-900 dark:text-sm-100">{issue.title}</p>
      <div className="mt-3 flex items-center gap-2">
        <Type.icon className={cn("h-4 w-4 shrink-0", Type.className)} aria-label={issue.type} />
        <span className="text-xs font-medium text-sm-500 dark:text-sm-400">{issue.key}</span>
        <div className="ml-auto flex items-center gap-2">
          <Status.icon className={cn("h-4 w-4", Status.className)} aria-label={Status.label} />
          <Priority.icon className={cn("h-4 w-4", Priority.className)} aria-label={Priority.label} />
          <AssigneeAvatar name={issue.owner} />
        </div>
      </div>
    </div>
  );
}

function Column({
  column,
  activeId,
  onAdd,
  onEdit,
}: {
  column: ColumnData;
  activeId: string | null;
  onAdd: (columnId: ColumnId, title: string) => void;
  onEdit: (issue: Issue) => void;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: column.id });
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");

  function cancel() {
    setAdding(false);
    setTitle("");
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = title.trim();
    if (!value) return;
    onAdd(column.id, value);
    setAdding(false);
    setTitle("");
  }

  return (
    <div
      ref={setNodeRef}
      className={cn(
        "flex w-80 shrink-0 flex-col rounded-2xl border border-sm-200 bg-sm-50 p-3 dark:border-sm-800 dark:bg-sm-900/60",
        isOver && "ring-2 ring-[var(--acc-1)]"
      )}
    >
      <div className="flex items-center justify-between px-1 pb-3">
        <h3 className="text-sm font-semibold text-sm-900 dark:text-sm-100">
          {column.title} <span className="ml-1 text-sm-400">{column.issues.length}</span>
        </h3>
        <span className="flex items-center gap-1 text-sm-400" aria-hidden="true">
          <ChevronsUpDown className="h-4 w-4" />
          <MoreHorizontal className="h-4 w-4" />
        </span>
      </div>

      <SortableContext items={column.issues.map((issue) => issue.id)} strategy={verticalListSortingStrategy}>
        <div className="flex flex-1 flex-col gap-3">
          {column.issues.map((issue) => (
            <IssueCard
              key={issue.id}
              issue={issue}
              columnId={column.id}
              active={activeId === issue.id}
              onEdit={onEdit}
            />
          ))}

          {adding && (
            <form
              onSubmit={submit}
              className="rounded-xl border border-sm-200 bg-white p-2 dark:border-sm-700 dark:bg-sm-900"
            >
              <input
                autoFocus
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") cancel();
                }}
                placeholder="Issue title"
                aria-label="Issue title"
                className="w-full bg-transparent px-1 py-1 text-sm text-sm-900 outline-none placeholder:text-sm-400 dark:text-sm-100"
              />
            </form>
          )}

          {!adding && column.issues.length === 0 && (
            <button
              type="button"
              onClick={() => setAdding(true)}
              aria-label="Add card"
              className="flex h-24 items-center justify-center rounded-xl border border-dashed border-sm-300 text-sm-400 transition-colors hover:bg-sm-100 dark:border-sm-700 dark:hover:bg-sm-800"
            >
              <Plus className="h-5 w-5" />
            </button>
          )}
        </div>
      </SortableContext>

      {!adding && column.issues.length > 0 && (
        <Button variant="outline" className="mt-3 w-full" onClick={() => setAdding(true)}>
          <Plus className="h-4 w-4" /> Add card
        </Button>
      )}
    </div>
  );
}

export default function KanbanPage() {
  const [columns, setColumns] = useState<ColumnData[]>(initialColumns);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [nextKey, setNextKey] = useState(101);
  const [editing, setEditing] = useState<Issue | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentText, setCommentText] = useState("");
  const [activityTab, setActivityTab] = useState<ActivityTab>("comments");
  const [assignee, setAssignee] = useState("");
  const [assigneeOpen, setAssigneeOpen] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!assigneeOpen) return;
    function onPointerDown(event: PointerEvent) {
      if (!(event.target as HTMLElement).closest("[data-assignee-picker]")) setAssigneeOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setAssigneeOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [assigneeOpen]);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  function onDragStart(event: DragStartEvent) {
    setActiveId(String(event.active.id));
  }

  function onDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveId(null);
    if (!over) return;
    setColumns((prev) => moveIssue(prev, String(active.id), String(over.id)));
  }

  function addIssue(columnId: ColumnId, title: string) {
    setColumns((prev) =>
      prev.map((column) =>
        column.id === columnId
          ? {
              ...column,
              issues: [
                ...column.issues,
                {
                  id: `i${Date.now()}`,
                  key: `EAPP-${nextKey}`,
                  title,
                  type: "task",
                  priority: "medium",
                  owner: "Alex Morgan",
                },
              ],
            }
          : column
      )
    );
    setNextKey((value) => value + 1);
  }

  function openEdit(issue: Issue) {
    setEditing(issue);
    setTitle(issue.title);
    setDescription(issue.description ?? "");
    setAttachments(issue.attachments ?? []);
    setComments(issue.comments ?? []);
    setCommentText("");
    setActivityTab("comments");
    setAssignee(issue.owner);
    setAssigneeOpen(false);
  }

  function addFiles(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;
    setAttachments((prev) => [
      ...prev,
      ...files.map((file, index) => ({ id: `${Date.now()}-${index}`, name: file.name, size: file.size })),
    ]);
    event.target.value = "";
  }

  function removeAttachment(id: string) {
    setAttachments((prev) => prev.filter((file) => file.id !== id));
  }

  function addComment() {
    const text = commentText.trim();
    if (!text) return;
    setComments((prev) => [...prev, { id: `c${Date.now()}`, author: "Alex Morgan", text, createdAt: "Just now" }]);
    setCommentText("");
  }

  function selectAssignee(name: string) {
    setAssignee(name);
    setAssigneeOpen(false);
  }

  function saveIssue(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = title.trim();
    if (!value || !editing) return;
    const editingId = editing.id;
    setColumns((prev) =>
      prev.map((column) => ({
        ...column,
        issues: column.issues.map((issue) =>
          issue.id === editingId
            ? { ...issue, title: value, description: description.trim(), attachments, comments, owner: assignee }
            : issue
        ),
      }))
    );
    setEditing(null);
  }

  const editingColumn = editing ? columns.find((column) => column.issues.some((issue) => issue.id === editing.id)) : undefined;
  const editingStatus = statusForColumn(editingColumn?.id ?? "todo");
  const StatusIcon = editingStatus.icon;
  const TypeIcon = editing ? typeIcon[editing.type].icon : null;
  const PriorityIcon = editing ? priorityIcon[editing.priority].icon : null;

  return (
    <div>
      <PageHeader title="Issues" description="A Jira-style board for tracking bugs, tasks and stories" />

      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={onDragStart} onDragEnd={onDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((column) => (
            <Column key={column.id} column={column} activeId={activeId} onAdd={addIssue} onEdit={openEdit} />
          ))}
        </div>
      </DndContext>

      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[85vh] max-w-4xl overflow-y-auto">
          <DialogTitle className="flex items-center gap-2 text-sm font-medium text-sm-500 dark:text-sm-400">
            {TypeIcon && <TypeIcon className={cn("h-4 w-4", editing && typeIcon[editing.type].className)} />}
            {editing?.key}
            <span className="text-sm-300 dark:text-sm-600">/</span>
            <span className="capitalize">{editing && typeText[editing.type]}</span>
          </DialogTitle>
          <DialogDescription className="sr-only">View and edit issue details.</DialogDescription>

          {editing && (
            <form className="mt-5 grid gap-6 md:grid-cols-[1fr_17rem]" onSubmit={saveIssue}>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="issue-title"
                    className="text-xs font-medium uppercase tracking-wide text-sm-500 dark:text-sm-400"
                  >
                    Title
                  </label>
                  <Textarea
                    id="issue-title"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    autoFocus
                    required
                    className="min-h-20 resize-none text-base font-semibold"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-xs font-medium uppercase tracking-wide text-sm-500 dark:text-sm-400">
                    Description
                  </span>
                  <RichTextEditor
                    key={editing.id}
                    defaultValue={editing.description ?? ""}
                    onChange={setDescription}
                    aria-label="Description"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-medium uppercase tracking-wide text-sm-500 dark:text-sm-400">
                    Attachments
                  </span>
                  {attachments.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center gap-2 rounded-lg border border-sm-200 px-3 py-2 text-sm dark:border-sm-700"
                    >
                      <Paperclip className="h-4 w-4 shrink-0 text-sm-400" />
                      <span className="min-w-0 flex-1 truncate text-sm-700 dark:text-sm-200">{file.name}</span>
                      <span className="shrink-0 text-xs text-sm-400">{formatSize(file.size)}</span>
                      <button
                        type="button"
                        aria-label={`Remove ${file.name}`}
                        onClick={() => removeAttachment(file.id)}
                        className="rounded p-1 text-sm-400 hover:bg-sm-100 hover:text-sm-600 dark:hover:bg-sm-800 dark:hover:text-sm-200"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                  <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-sm-300 px-4 py-6 dark:border-sm-700">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-500 text-white">
                      <Paperclip className="h-4 w-4" />
                    </span>
                    <Button type="button" variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
                      Add attachment
                    </Button>
                    <input
                      ref={fileRef}
                      type="file"
                      multiple
                      aria-label="Upload attachment"
                      className="sr-only"
                      onChange={addFiles}
                    />
                  </div>
                </div>

                <section className="flex flex-col gap-3">
                  <h3 className="text-sm font-semibold text-sm-900 dark:text-sm-100">Activity</h3>
                  <div
                    role="tablist"
                    aria-label="Activity filters"
                    className="flex w-fit flex-wrap items-center gap-1 rounded-md border border-sm-200 p-0.5 dark:border-sm-700"
                  >
                    {activityTabs.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={activityTab === tab.id}
                        onClick={() => setActivityTab(tab.id)}
                        className={cn(
                          "rounded px-3 py-1 text-xs font-medium transition-colors",
                          activityTab === tab.id
                            ? "bg-primary-soft text-[color:var(--acc-2)]"
                            : "text-sm-500 hover:bg-sm-100 dark:text-sm-400 dark:hover:bg-sm-800"
                        )}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {(activityTab === "all" || activityTab === "comments") && (
                    <>
                      <div className="flex gap-3">
                        <Avatar name="Alex Morgan" size="sm" />
                        <div className="flex-1 rounded-lg border border-sm-200 bg-sm-50 p-3 dark:border-sm-700 dark:bg-sm-800/40">
                          <Input
                            value={commentText}
                            onChange={(event) => setCommentText(event.target.value)}
                            onKeyDown={(event) => {
                              if (event.key === "Enter") {
                                event.preventDefault();
                                addComment();
                              }
                            }}
                            placeholder="Add a comment…"
                            aria-label="Add a comment"
                            className="h-8 border-0 bg-transparent px-0 focus:outline-none dark:bg-transparent"
                          />
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            {quickReplies.map((reply) => (
                              <button
                                key={reply}
                                type="button"
                                onClick={() => setCommentText(reply)}
                                className="text-xs text-sm-500 hover:text-sm-900 dark:text-sm-400 dark:hover:text-sm-100"
                              >
                                {reply}
                              </button>
                            ))}
                            <Button
                              type="button"
                              size="sm"
                              className="ml-auto"
                              disabled={!commentText.trim()}
                              onClick={addComment}
                            >
                              Comment
                            </Button>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col gap-4">
                        {comments.map((comment) => (
                          <div key={comment.id} className="flex gap-3">
                            <Avatar name={comment.author} size="sm" />
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-baseline gap-2">
                                <span className="text-sm font-semibold text-sm-900 dark:text-sm-100">
                                  {comment.author}
                                </span>
                                <span className="text-xs text-sm-400">{comment.createdAt}</span>
                              </div>
                              <p className="mt-1 text-sm text-sm-700 dark:text-sm-200">{comment.text}</p>
                            </div>
                          </div>
                        ))}
                        {comments.length === 0 && <p className="text-sm text-sm-400">No comments yet.</p>}
                      </div>
                    </>
                  )}

                  {activityTab === "history" && <p className="text-sm text-sm-400">No history yet.</p>}
                  {activityTab === "worklog" && <p className="text-sm text-sm-400">No work logged yet.</p>}
                </section>
              </div>

              <aside className="h-fit rounded-lg border border-sm-200 p-4 dark:border-sm-700">
                <h3 className="text-sm font-semibold text-sm-900 dark:text-sm-100">Details</h3>
                <dl className="mt-4 flex flex-col gap-3 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-sm-500 dark:text-sm-400">Status</dt>
                    <dd className="flex items-center gap-1.5 font-medium text-sm-700 dark:text-sm-200">
                      <StatusIcon className={cn("h-4 w-4", editingStatus.className)} />
                      {editingStatus.label}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-sm-500 dark:text-sm-400">Priority</dt>
                    <dd className="flex items-center gap-1.5 font-medium text-sm-700 dark:text-sm-200">
                      {PriorityIcon && <PriorityIcon className={cn("h-4 w-4", priorityIcon[editing.priority].className)} />}
                      {priorityText[editing.priority]}
                    </dd>
                  </div>
                  <div className="flex min-w-0 items-center justify-between gap-2">
                    <dt className="text-sm-500 dark:text-sm-400">Assignee</dt>
                    <dd className="relative min-w-0" data-assignee-picker>
                      <div className="flex min-w-0 items-center gap-1 rounded-md border border-sm-200 pl-1 dark:border-sm-700">
                        <button
                          type="button"
                          aria-haspopup="listbox"
                          aria-expanded={assigneeOpen}
                          onClick={() => setAssigneeOpen((open) => !open)}
                          className="flex min-w-0 items-center gap-1.5 py-1 pr-1 text-left"
                        >
                          <AssigneeAvatar name={assignee} />
                          <span className="max-w-28 truncate text-sm font-medium text-sm-700 dark:text-sm-200">
                            {assignee || "Unassigned"}
                          </span>
                        </button>
                        {assignee && (
                          <button
                            type="button"
                            aria-label="Clear assignee"
                            onClick={() => selectAssignee("")}
                            className="mr-1 rounded p-0.5 text-sm-400 hover:bg-sm-100 hover:text-sm-600 dark:hover:bg-sm-800 dark:hover:text-sm-200"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>

                      {assigneeOpen && (
                        <div
                          role="listbox"
                          aria-label="Assignee"
                          className="absolute right-0 z-20 mt-1 max-h-64 w-64 overflow-y-auto rounded-lg border border-sm-200 bg-white py-1 shadow-card-lg dark:border-sm-700 dark:bg-sm-900"
                        >
                          <button
                            type="button"
                            role="option"
                            aria-selected={assignee === "Alex Morgan"}
                            onClick={() => selectAssignee("Alex Morgan")}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-sm-100 dark:hover:bg-sm-800"
                          >
                            <AssigneeAvatar name="Alex Morgan" />
                            <span className="truncate text-sm-700 dark:text-sm-200">
                              Alex Morgan <span className="text-sm-400">(Assign to me)</span>
                            </span>
                          </button>
                          <button
                            type="button"
                            role="option"
                            aria-selected={!assignee}
                            onClick={() => selectAssignee("")}
                            className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-sm-100 dark:hover:bg-sm-800"
                          >
                            <AssigneeAvatar name="" />
                            <span className="text-sm-700 dark:text-sm-200">Unassigned</span>
                          </button>
                          {members.map((member) => (
                            <button
                              key={member}
                              type="button"
                              role="option"
                              aria-selected={assignee === member}
                              onClick={() => selectAssignee(member)}
                              className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm hover:bg-sm-100 dark:hover:bg-sm-800"
                            >
                              <Avatar name={member} size="sm" />
                              <span className="truncate text-sm-700 dark:text-sm-200">{member}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-sm-500 dark:text-sm-400">Type</dt>
                    <dd className="flex items-center gap-1.5 font-medium capitalize text-sm-700 dark:text-sm-200">
                      {TypeIcon && <TypeIcon className={cn("h-4 w-4", typeIcon[editing.type].className)} />}
                      {typeText[editing.type]}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-sm-500 dark:text-sm-400">Key</dt>
                    <dd className="font-medium text-sm-700 dark:text-sm-200">{editing.key}</dd>
                  </div>
                </dl>
              </aside>

              <div className="flex justify-end gap-2 md:col-span-2">
                <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
                <Button type="submit">Save</Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
