const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

/**
 * Validate and canonicalize the public API origin.
 *
 * HTTPS is required everywhere except loopback HTTP, which is useful for local
 * development and isolated Docker smoke tests. Credentials, paths, queries and
 * fragments are rejected: the client appends the fixed `/api/v1` path itself,
 * and the CSP mirrors this exact origin.
 */
export function parseApiBaseUrl(raw: string): string {
  if (!raw) throw new Error("API base URL is required");
  for (const character of raw) {
    const code = character.charCodeAt(0);
    if (code <= 0x20 || code === 0x7f) {
      throw new Error("API base URL must not contain whitespace or control characters");
    }
  }

  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    throw new Error("API base URL must be an absolute URL");
  }

  if (parsed.username || parsed.password) {
    throw new Error("API base URL must not contain credentials");
  }
  if (parsed.search || parsed.hash) {
    throw new Error("API base URL must be an origin without a query or fragment");
  }
  if (parsed.pathname !== "/" && parsed.pathname !== "") {
    throw new Error("API base URL must be an origin without a path");
  }

  if (parsed.protocol === "https:") {
    // Any HTTPS origin is acceptable.
  } else if (parsed.protocol === "http:" && LOOPBACK_HOSTS.has(parsed.hostname)) {
    // Loopback HTTP is only for local development and isolated smoke tests.
  } else {
    throw new Error("API base URL must use HTTPS (HTTP is only allowed for loopback)");
  }

  if (!parsed.hostname) {
    throw new Error("API base URL must include a hostname");
  }
  return parsed.origin;
}
