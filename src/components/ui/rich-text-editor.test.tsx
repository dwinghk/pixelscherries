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
});
