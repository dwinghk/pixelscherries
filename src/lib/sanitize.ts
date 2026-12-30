/**
 * Minimal allowlist HTML sanitizer for rich-text content.
 * Strips scripts, event handlers, unsafe link protocols and unknown tags.
 */
const ALLOWED_TAGS = new Set([
  "p", "br", "div", "span", "b", "strong", "i", "em", "u", "s", "strike", "del",
  "ul", "ol", "li", "a", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "code", "pre", "hr",
]);

/** Tags whose entire subtree is removed, not just unwrapped. */
const DROPPED_TAGS = new Set([
  "script", "style", "iframe", "object", "embed", "template", "noscript", "meta", "link", "base",
  "form", "input", "button", "textarea", "select", "option", "svg", "math",
  "img", "video", "audio", "source", "track", "canvas", "frame", "frameset",
]);

const SAFE_PROTOCOLS = new Set(["http", "https", "mailto", "tel"]);

export function isSafeUrl(raw: string): boolean {
  // Browsers ignore control characters/whitespace inside a URL scheme.
  let value = "";
  for (const ch of raw) {
    const code = ch.charCodeAt(0);
    if (code > 0x20 && code !== 0x7f) value += ch;
  }
  if (!value) return false;
  const scheme = /^([a-z][a-z0-9+.-]*):/i.exec(value);
  return !scheme || SAFE_PROTOCOLS.has(scheme[1].toLowerCase());
}

function cleanChildren(parent: Node): void {
  for (const child of Array.from(parent.childNodes)) {
    if (child.nodeType === Node.COMMENT_NODE) {
      child.remove();
      continue;
    }
    if (child.nodeType !== Node.ELEMENT_NODE) continue;

    const element = child as Element;
    const tag = element.tagName.toLowerCase();
    if (DROPPED_TAGS.has(tag)) {
      element.remove();
      continue;
    }

    cleanChildren(element);

    if (!ALLOWED_TAGS.has(tag)) {
      element.replaceWith(...Array.from(element.childNodes));
      continue;
    }

    for (const attr of Array.from(element.attributes)) {
      if (tag === "a" && attr.name === "href") {
        if (!isSafeUrl(attr.value)) element.removeAttribute("href");
      } else {
        element.removeAttribute(attr.name);
      }
    }
    if (tag === "a") element.setAttribute("rel", "noopener noreferrer");
  }
}

export function sanitizeHtml(html: string): string {
  if (typeof DOMParser === "undefined") return html.replace(/<[^>]*>/g, "");
  const doc = new DOMParser().parseFromString(html, "text/html");
  cleanChildren(doc.body);
  return doc.body.innerHTML;
}
