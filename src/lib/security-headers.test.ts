import { describe, expect, it } from "vitest";
import { buildSecurityHeaders } from "./security-headers";

describe("buildSecurityHeaders", () => {
  const headers = buildSecurityHeaders("https://api.example.test");

  it("allows the configured API origin in connect-src", () => {
    expect(headers).toContain("connect-src 'self' https://api.example.test");
  });

  it("keeps scripts same-origin while allowing the existing inline styles", () => {
    expect(headers).toContain("script-src 'self'");
    expect(headers).toContain("style-src 'self' 'unsafe-inline'");
    expect(headers).toContain("font-src 'self' data:");
    expect(headers).not.toMatch(/script-src[^;]*(unsafe-inline|unsafe-eval)/);
  });

  it("locks down objects, base URLs, forms and framing", () => {
    for (const directive of [
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ]) {
      expect(headers).toContain(directive);
    }
  });

  it("adds the other browser hardening headers", () => {
    for (const header of [
      "X-Content-Type-Options",
      "X-Frame-Options",
      "Referrer-Policy",
      "Permissions-Policy",
      "Strict-Transport-Security",
    ]) {
      expect(headers).toContain(header);
    }
  });

  it("ends with a newline", () => {
    expect(headers.endsWith("\n")).toBe(true);
  });

  it("rejects an invalid API base URL", () => {
    expect(() => buildSecurityHeaders("http://api.example.test")).toThrow();
  });
});
