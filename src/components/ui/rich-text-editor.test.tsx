import { describe, it, expect, vi, beforeEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { RichTextEditor } from "./rich-text-editor";

const execCommand = vi.fn();

beforeEach(() => {
  execCommand.mockReset();
  Object.defineProperty(document, "execCommand", { value: execCommand, configurable: true, writable: true });
});

describe("RichTextEditor", () => {
  it("renders initial HTML and the toolbar", () => {
    render(<RichTextEditor defaultValue="<p>Hello</p>" />);

    expect(screen.getByText("Hello")).toBeInTheDocument();
    for (const label of [
      "Bold",
      "Italic",
      "Underline",
      "Strikethrough",
      "Bulleted list",
      "Numbered list",
      "Link",
      "Undo",
      "Redo",
      "Clear",
    ]) {
      expect(screen.getByRole("button", { name: label })).toBeInTheDocument();
    }
  });

  it("runs formatting commands", () => {
    render(<RichTextEditor />);

    fireEvent.mouseDown(screen.getByRole("button", { name: "Bold" }));
    fireEvent.click(screen.getByRole("button", { name: "Bold" }));

    expect(execCommand).toHaveBeenCalledWith("bold", false, undefined);
  });

  it("emits HTML on input", () => {
    const onChange = vi.fn();
    render(<RichTextEditor defaultValue="<p>Hello</p>" onChange={onChange} />);

    const editor = screen.getByRole("textbox", { name: "Rich text editor" });
    editor.innerHTML = "<p>Changed</p>";
    fireEvent.input(editor);

    expect(onChange).toHaveBeenCalledWith("<p>Changed</p>");
  });

  it("shows the placeholder when empty", () => {
    render(<RichTextEditor placeholder="Start writing" />);

    expect(screen.getByText("Start writing")).toBeInTheDocument();
  });

  it("sanitizes dangerous initial HTML", () => {
    const { container } = render(
      <RichTextEditor defaultValue={'<script>alert(1)</script><p onclick="alert(1)">Safe</p>'} />
    );

    expect(screen.getByText("Safe")).toBeInTheDocument();
    expect(container.querySelector("script")).toBeNull();
    expect(screen.getByText("Safe").getAttribute("onclick")).toBeNull();
  });

  it("sanitizes HTML emitted on input", () => {
    const onChange = vi.fn();
    render(<RichTextEditor onChange={onChange} />);

    const editor = screen.getByRole("textbox", { name: "Rich text editor" });
    editor.innerHTML = '<p>Hi</p><img src="x" onerror="alert(1)">';
    fireEvent.input(editor);

    expect(onChange).toHaveBeenCalledWith("<p>Hi</p>");
  });

  it("sanitizes pasted HTML before inserting it", () => {
    render(<RichTextEditor />);
    const editor = screen.getByRole("textbox", { name: "Rich text editor" });

    const notCancelled = fireEvent.paste(editor, {
      clipboardData: {
        getData: (type: string) =>
          type === "text/html"
            ? '<p>Safe</p><img src=x onerror="alert(1)"><script>alert(1)</script>'
            : "",
      },
    });

    expect(notCancelled).toBe(false);
    expect(execCommand).toHaveBeenCalledWith("insertHTML", false, "<p>Safe</p>");
    expect(execCommand).not.toHaveBeenCalledWith(
      "insertHTML",
      false,
      expect.stringContaining("onerror")
    );
  });

  it("inserts plain-text paste as text, not HTML", () => {
    render(<RichTextEditor />);
    const editor = screen.getByRole("textbox", { name: "Rich text editor" });

    const notCancelled = fireEvent.paste(editor, {
      clipboardData: {
        getData: (type: string) =>
          type === "text/plain" ? "<script>alert(1)</script>" : "",
      },
    });

    expect(notCancelled).toBe(false);
    expect(execCommand).toHaveBeenCalledWith("insertText", false, "<script>alert(1)</script>");
  });

  it("sanitizes dropped HTML before inserting it", () => {
    render(<RichTextEditor />);
    const editor = screen.getByRole("textbox", { name: "Rich text editor" });

    const notCancelled = fireEvent.drop(editor, {
      dataTransfer: {
        getData: (type: string) =>
          type === "text/html" ? '<p>Dropped</p><svg onload="alert(1)"></svg>' : "",
      },
    });

    expect(notCancelled).toBe(false);
    expect(execCommand).toHaveBeenCalledWith("insertHTML", false, "<p>Dropped</p>");
  });

  it("rejects unsafe link URLs", () => {
    const promptSpy = vi.spyOn(window, "prompt").mockReturnValue("javascript:alert(1)");
    const alertSpy = vi.spyOn(window, "alert").mockImplementation(() => {});
    render(<RichTextEditor />);

    fireEvent.click(screen.getByRole("button", { name: "Link" }));

    expect(execCommand).not.toHaveBeenCalled();
    expect(alertSpy).toHaveBeenCalled();
    promptSpy.mockRestore();
    alertSpy.mockRestore();
  });
});
