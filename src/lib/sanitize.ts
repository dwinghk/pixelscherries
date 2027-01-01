import DOMPurify from "dompurify";

/**
 * A string that has passed through the allowlist sanitizer. Only sanitizeHtml
 * produces this type, which keeps unreviewed HTML from reaching innerHTML.
 */
declare const safeHtmlBrand: unique symbol;
export type SafeHtml = string & { readonly [safeHtmlBrand]: true };

const ALLOWED_TAGS = [
  "p", "br", "div", "span", "b", "strong", "i", "em", "u", "s", "strike", "del",
  "ul", "ol", "li", "a", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "code", "pre", "hr",
];

const SAFE_PROTOCOLS = new Set(["http", "https", "mailto", "tel"]);

export function isSafeUrl(raw: string): boolean {
  const value = raw.trim();
  if (!value) return false;

  for (const character of value) {
    const code = character.charCodeAt(0);
    if (code <= 0x20 || code === 0x7f || character === "\\") return false;
  }
  if (value.startsWith("//")) return false;
  if (value.startsWith("/") || value.startsWith("#") || value.startsWith("?")) return true;

  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(value);
  return scheme !== null && SAFE_PROTOCOLS.has(scheme[1].toLowerCase());
}

export function sanitizeHtml(html: string): SafeHtml {
  const cleaned = DOMPurify.sanitize(html, {
    ALLOWED_TAGS,
    ALLOWED_ATTR: ["href"],
    ALLOW_DATA_ATTR: false,
    ALLOW_ARIA_ATTR: false,
  });

  // DOMPurify removes unsafe protocols, but the editor's link contract is
  // stricter than the default URI regex (no protocol-relative/backslash forms).
  const doc = new DOMParser().parseFromString(cleaned, "text/html");
  for (const anchor of Array.from(doc.body.querySelectorAll("a"))) {
    const href = anchor.getAttribute("href");
    if (href !== null && !isSafeUrl(href)) anchor.removeAttribute("href");
    anchor.removeAttribute("target");
    anchor.setAttribute("rel", "noopener noreferrer");
  }
  return doc.body.innerHTML as SafeHtml;
}
