import {
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type DragEvent,
  type ReactNode,
} from "react";
import {
  Bold,
  Eraser,
  Italic,
  Link2,
  List,
  ListOrdered,
  Redo2,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { isSafeUrl, sanitizeHtml, type SafeHtml } from "@/lib/sanitize";

export interface RichTextEditorProps {
  /** Initial HTML. The editor is uncontrolled after mount. */
  defaultValue?: string;
  onChange?: (html: SafeHtml) => void;
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
}

function ToolButton({
  label,
  pressed,
  onClick,
  children,
}: {
  label: string;
  pressed?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onMouseDown={(event) => event.preventDefault()}
      onClick={onClick}
      className={cn(
        "inline-flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-muted-foreground transition-colors hover:bg-border",
        pressed && "bg-border text-foreground"
      )}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />;
}

function insertTransfer(data: Pick<DataTransfer, "getData">): void {
  if (typeof document.execCommand !== "function") return;

  const rawHtml = data.getData("text/html");
  const safeHtml = rawHtml ? sanitizeHtml(rawHtml) : null;
  if (safeHtml) {
    document.execCommand("insertHTML", false, safeHtml);
    return;
  }

  const text = data.getData("text/plain");
  if (text) document.execCommand("insertText", false, text);
}

export function RichTextEditor({
  defaultValue = "",
  onChange,
  placeholder = "Start writing…",
  className,
  "aria-label": ariaLabel = "Rich text editor",
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const initialized = useRef(false);
  const [empty, setEmpty] = useState(!defaultValue);
  const [active, setActive] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (initialized.current || !editorRef.current) return;
    editorRef.current.innerHTML = sanitizeHtml(defaultValue);
    setEmpty(!editorRef.current.textContent?.trim());
    initialized.current = true;
  }, [defaultValue]);

  useEffect(() => {
    if (typeof document.queryCommandState !== "function") return;
    function update() {
      setActive({
        bold: document.queryCommandState("bold"),
        italic: document.queryCommandState("italic"),
        underline: document.queryCommandState("underline"),
        strikeThrough: document.queryCommandState("strikeThrough"),
        insertUnorderedList: document.queryCommandState("insertUnorderedList"),
        insertOrderedList: document.queryCommandState("insertOrderedList"),
      });
    }
    document.addEventListener("selectionchange", update);
    return () => document.removeEventListener("selectionchange", update);
  }, []);

  function sync() {
    const raw = editorRef.current?.innerHTML ?? "";
    const html = sanitizeHtml(raw);
    if (editorRef.current && html !== raw) editorRef.current.innerHTML = html;
    setEmpty(!editorRef.current?.textContent?.trim());
    onChange?.(html);
  }

  function exec(command: string, value?: string) {
    editorRef.current?.focus();
    document.execCommand(command, false, value);
    sync();
  }

  function addLink() {
    const url = window.prompt("Link URL", "https://");
    if (!url) return;
    if (!isSafeUrl(url)) {
      window.alert("Only http(s), mailto and tel links are supported.");
      return;
    }
    exec("createLink", url);
  }

  function clear() {
    if (!editorRef.current) return;
    const empty = sanitizeHtml("");
    editorRef.current.innerHTML = empty;
    setEmpty(true);
    onChange?.(empty);
    editorRef.current.focus();
  }

  function paste(event: ClipboardEvent<HTMLDivElement>) {
    if (!event.clipboardData) return;
    event.preventDefault();
    insertTransfer(event.clipboardData);
    sync();
  }

  function drop(event: DragEvent<HTMLDivElement>) {
    if (!event.dataTransfer) return;
    event.preventDefault();
    insertTransfer(event.dataTransfer);
    sync();
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-border bg-surface",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-1 border-b border-border bg-surface-subtle px-2 py-1.5">
        <ToolButton label="Paragraph" onClick={() => exec("formatBlock", "p")}>
          <span className="text-xs font-semibold">P</span>
        </ToolButton>
        <ToolButton label="Heading 1" onClick={() => exec("formatBlock", "h1")}>
          <span className="text-xs font-bold">H1</span>
        </ToolButton>
        <ToolButton label="Heading 2" onClick={() => exec("formatBlock", "h2")}>
          <span className="text-xs font-bold">H2</span>
        </ToolButton>

        <Divider />

        <ToolButton label="Bold" pressed={active.bold} onClick={() => exec("bold")}>
          <Bold className="size-4" />
        </ToolButton>
        <ToolButton label="Italic" pressed={active.italic} onClick={() => exec("italic")}>
          <Italic className="size-4" />
        </ToolButton>
        <ToolButton label="Underline" pressed={active.underline} onClick={() => exec("underline")}>
          <Underline className="size-4" />
        </ToolButton>
        <ToolButton label="Strikethrough" pressed={active.strikeThrough} onClick={() => exec("strikeThrough")}>
          <Strikethrough className="size-4" />
        </ToolButton>

        <Divider />

        <ToolButton
          label="Bulleted list"
          pressed={active.insertUnorderedList}
          onClick={() => exec("insertUnorderedList")}
        >
          <List className="size-4" />
        </ToolButton>
        <ToolButton
          label="Numbered list"
          pressed={active.insertOrderedList}
          onClick={() => exec("insertOrderedList")}
        >
          <ListOrdered className="size-4" />
        </ToolButton>

        <Divider />

        <ToolButton label="Link" onClick={addLink}>
          <Link2 className="size-4" />
        </ToolButton>

        <Divider />

        <ToolButton label="Undo" onClick={() => exec("undo")}>
          <Undo2 className="size-4 rtl:-scale-x-100" />
        </ToolButton>
        <ToolButton label="Redo" onClick={() => exec("redo")}>
          <Redo2 className="size-4 rtl:-scale-x-100" />
        </ToolButton>
        <ToolButton label="Clear" onClick={clear}>
          <Eraser className="size-4" />
        </ToolButton>
      </div>

      <div className="relative">
        {empty && (
          <span className="pointer-events-none absolute start-4 top-4 text-sm text-subtle-foreground">{placeholder}</span>
        )}
        <div
          ref={editorRef}
          role="textbox"
          aria-label={ariaLabel}
          aria-multiline="true"
          contentEditable
          suppressContentEditableWarning
          onInput={sync}
          onPaste={paste}
          onDrop={drop}
          className="rte-content prose max-w-none min-h-48 w-full px-4 py-4 text-foreground outline-none"
        />
      </div>
    </div>
  );
}
