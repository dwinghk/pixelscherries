import { describe, it, expect } from "vitest";
import { isSafeUrl, sanitizeHtml } from "./sanitize";

describe("sanitizeHtml", () => {
  it("keeps allowed formatting", () => {
    expect(sanitizeHtml("<p>Hello <strong>world</strong></p>")).toBe(
      "<p>Hello <strong>world</strong></p>"
    );
  });

  it("drops scripts, styles and dangerous elements", () => {
    const out = sanitizeHtml(
      '<script>alert(1)</script><style>body{}</style><img src=x onerror="alert(1)"><p>Safe</p>'
    );
    expect(out).toBe("<p>Safe</p>");
  });

  it("strips event handlers and inline styles", () => {
    const out = sanitizeHtml('<p onclick="alert(1)" style="color:red">Hi</p>');
    expect(out).toBe("<p>Hi</p>");
  });

  it("removes javascript: links but keeps https links", () => {
    expect(sanitizeHtml('<a href="javascript:alert(1)">bad</a>')).toBe(
      '<a rel="noopener noreferrer">bad</a>'
    );
    expect(sanitizeHtml('<a href="https://example.com">ok</a>')).toBe(
      '<a href="https://example.com" rel="noopener noreferrer">ok</a>'
    );
  });

  it("unwraps unknown tags while keeping their text", () => {
    expect(sanitizeHtml("<section><p>Text</p></section>")).toBe("<p>Text</p>");
  });
});

describe("isSafeUrl", () => {
  it("allows http(s), mailto, tel and relative URLs", () => {
    for (const url of ["https://example.com", "http://a.b", "mailto:a@b.c", "tel:+123", "/docs", "#top"]) {
      expect(isSafeUrl(url)).toBe(true);
    }
  });

  it("rejects javascript, data and obfuscated schemes", () => {
    for (const url of ["javascript:alert(1)", " JaVaScRiPt:alert(1)", "java\tscript:alert(1)", "data:text/html,<script>", "vbscript:msgbox(1)"]) {
      expect(isSafeUrl(url)).toBe(false);
    }
  });
});
