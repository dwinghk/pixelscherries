import { describe, expect, it } from "vitest";
import { parseApiBaseUrl } from "./api-url";

describe("parseApiBaseUrl", () => {
  it("accepts HTTPS origins and strips trailing slashes", () => {
    expect(parseApiBaseUrl("https://api.example.test")).toBe("https://api.example.test");
    expect(parseApiBaseUrl("https://api.example.test/")).toBe("https://api.example.test");
    expect(parseApiBaseUrl("https://api.example.test:8443")).toBe("https://api.example.test:8443");
  });

  it("accepts loopback HTTP for local development and tests", () => {
    expect(parseApiBaseUrl("http://localhost:8080")).toBe("http://localhost:8080");
    expect(parseApiBaseUrl("http://127.0.0.1:8080")).toBe("http://127.0.0.1:8080");
    expect(parseApiBaseUrl("http://[::1]:8080")).toBe("http://[::1]:8080");
  });

  it.each([
    "",
    " ",
    " api.example.test",
    "https://api.example.test ",
    "https://api.example.test\n",
    "/api",
    "api.example.test",
    "http://api.example.test",
    "http://localhost.evil.test",
    "https://user:pass@api.example.test",
    "https://api.example.test/v1",
    "https://api.example.test?x=1",
    "https://api.example.test#fragment",
    "javascript:alert(1)",
    "data:text/html,<script>alert(1)</script>",
  ])("rejects %j", (value) => {
    expect(() => parseApiBaseUrl(value)).toThrow();
  });
});
