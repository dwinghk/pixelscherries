import { describe, it, expect } from "vitest";
import { isSafeUrl, sanitizeHtml } from "./sanitize";

function parseSanitized(html: string): HTMLElement {
  const doc = new DOMParser().parseFromString(html, "text/html");
  return doc.body;
}

describe("sanitizeHtml", () => {
  it("keeps allowed formatting", () => {
    expect(sanitizeHtml("<p>Hello <strong>world</strong></p>")).toBe(
      "<p>Hello <strong>world</strong></p>"
    );
  });

  it("drops scripts, styles, images and other dangerous elements", () => {
    const outputs = [
      sanitizeHtml('<script>alert("script")</script><p>Safe</p>'),
      sanitizeHtml('<style>body{display:none}</style><p>Safe</p>'),
      sanitizeHtml('<img src=x onerror="alert(1)"><p>Safe</p>'),
      sanitizeHtml('<svg onload="alert(1)"></svg><p>Safe</p>'),
      sanitizeHtml("<math><mtext>x</mtext></math><p>Safe</p>"),
      sanitizeHtml('<iframe src="https://evil.test"></iframe><p>Safe</p>'),
      sanitizeHtml("<form><input name=x></form><p>Safe</p>"),
    ];

    for (const output of outputs) {
      const body = parseSanitized(output);
      expect(body.querySelector("script, style, img, svg, math, iframe, form, input")).toBeNull();
      expect(body.textContent).toContain("Safe");
      expect(output).not.toMatch(/onerror|onload|alert\s*\(/i);
    }
  });

  it("strips event handlers and inline styles", () => {
    const out = sanitizeHtml('<p onclick="alert(1)" style="color:red" data-x="1">Hi</p>');
    expect(out).toBe("<p>Hi</p>");
  });

  it("removes unsafe link protocols and keeps safe links", () => {
    const payloads = [
      "javascript:alert(1)",
      " JaVaScRiPt:alert(1)",
      "java\tscript:alert(1)",
      "javascript&#58;alert(1)",
      "java&#x0A;script:alert(1)",
      "data:text/html,<script>alert(1)</script>",
      "vbscript:msgbox(1)",
      "//evil.test/path",
      "\\\\evil.test\\path",
      "/\\evil.test",
    ];

    for (const payload of payloads) {
      const body = parseSanitized(sanitizeHtml(`<a href="${payload}">bad</a>`));
      const anchor = body.querySelector("a");
      expect(anchor, payload).not.toBeNull();
      expect(anchor?.getAttribute("href"), payload).toBeNull();
      expect(anchor?.getAttribute("rel"), payload).toBe("noopener noreferrer");
    }
  });

  it("keeps safe links and removes target/event attributes", () => {
    for (const href of ["https://example.com", "http://a.b", "mailto:a@b.c", "tel:+123", "/docs", "#top", "?next=/docs"]) {
      const body = parseSanitized(sanitizeHtml(`<a href="${href}" target="_blank" onclick="alert(1)">ok</a>`));
      const anchor = body.querySelector("a");
      expect(anchor?.getAttribute("href"), href).toBe(href);
      expect(anchor?.getAttribute("target"), href).toBeNull();
      expect(anchor?.getAttribute("onclick"), href).toBeNull();
      expect(anchor?.getAttribute("rel"), href).toBe("noopener noreferrer");
    }
  });

  it("unwraps unknown tags while keeping their text", () => {
    expect(sanitizeHtml("<section><p>Text</p></section>")).toBe("<p>Text</p>");
  });
});

describe("isSafeUrl", () => {
  it("allows http(s), mailto, tel and root/fragment/query-relative URLs", () => {
    for (const url of [
      "https://example.com",
      "http://a.b",
      "mailto:a@b.c",
      "tel:+123",
      "/docs",
      "#top",
      "?next=/docs",
      "  https://example.com  ",
    ]) {
      expect(isSafeUrl(url), url).toBe(true);
    }
  });

  it("rejects executable schemes, protocol-relative links, backslashes and control characters", () => {
    for (const url of [
      "javascript:alert(1)",
      " JaVaScRiPt:alert(1)",
      "java\tscript:alert(1)",
      "data:text/html,<script>",
      "vbscript:msgbox(1)",
      "ftp://example.com/file",
      "//evil.test",
      "\\\\evil.test\\path",
      "/\\evil.test",
      "https://example.com/\nnext",
      "docs",
      "",
      "   ",
    ]) {
      expect(isSafeUrl(url), url).toBe(false);
    }
  });
});
