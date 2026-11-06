import { useEffect, useRef, useState, type ReactNode } from "react";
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

export interface RichTextEditorProps {
  /** Initial HTML. The editor is uncontrolled after mount. */
  defaultValue?: string;
  onChange?: (html: string) => void;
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
        "inline-flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-sm-600 transition-colors hover:bg-sm-200 dark:text-sm-300 dark:hover:bg-sm-700",
        pressed && "bg-sm-200 text-sm-900 dark:bg-sm-700 dark:text-sm-100"
      )}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-1 h-5 w-px bg-sm-200 dark:bg-sm-700" aria-hidden="true" />;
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
    editorRef.current.innerHTML = defaultValue;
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
    const html = editorRef.current?.innerHTML ?? "";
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
    if (url) exec("createLink", url);
  }

  function clear() {
    if (!editorRef.current) return;
    editorRef.current.innerHTML = "";
    setEmpty(true);
    onChange?.("");
    editorRef.current.focus();
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-sm-200 bg-white dark:border-sm-700 dark:bg-sm-900",
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-1 border-b border-sm-200 bg-sm-50 px-2 py-1.5 dark:border-sm-700 dark:bg-sm-800/50">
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
          <Bold className="h-4 w-4" />
        </ToolButton>
        <ToolButton label="Italic" pressed={active.italic} onClick={() => exec("italic")}>
          <Italic className="h-4 w-4" />
        </ToolButton>
        <ToolButton label="Underline" pressed={active.underline} onClick={() => exec("underline")}>
          <Underline className="h-4 w-4" />
        </ToolButton>
        <ToolButton label="Strikethrough" pressed={active.strikeThrough} onClick={() => exec("strikeThrough")}>
          <Strikethrough className="h-4 w-4" />
        </ToolButton>

        <Divider />

        <ToolButton
          label="Bulleted list"
          pressed={active.insertUnorderedList}
          onClick={() => exec("insertUnorderedList")}
        >
          <List className="h-4 w-4" />
        </ToolButton>
        <ToolButton
          label="Numbered list"
          pressed={active.insertOrderedList}
          onClick={() => exec("insertOrderedList")}
        >
          <ListOrdered className="h-4 w-4" />
        </ToolButton>

        <Divider />

        <ToolButton label="Link" onClick={addLink}>
          <Link2 className="h-4 w-4" />
        </ToolButton>

        <Divider />

        <ToolButton label="Undo" onClick={() => exec("undo")}>
          <Undo2 className="h-4 w-4" />
        </ToolButton>
        <ToolButton label="Redo" onClick={() => exec("redo")}>
          <Redo2 className="h-4 w-4" />
        </ToolButton>
        <ToolButton label="Clear" onClick={clear}>
          <Eraser className="h-4 w-4" />
        </ToolButton>
      </div>

      <div className="relative">
        {empty && (
          <span className="pointer-events-none absolute left-4 top-4 text-sm text-sm-400">{placeholder}</span>
        )}
        <div
          ref={editorRef}
          role="textbox"
          aria-label={ariaLabel}
          aria-multiline="true"
          contentEditable
          suppressContentEditableWarning
          onInput={sync}
          className="rte-content min-h-48 w-full px-4 py-4 text-sm text-sm-900 outline-none dark:text-sm-100"
        />
      </div>
    </div>
  );
}
