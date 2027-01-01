import { parseApiBaseUrl } from "./api-url";

/**
 * Returns the nginx server-level header block used by the production image.
 * The CSP connect-src is generated from the same configured API origin that
 * Vite bakes into the client, so the two cannot silently diverge.
 */
export function buildSecurityHeaders(apiBaseUrl: string): string {
  const apiOrigin = parseApiBaseUrl(apiBaseUrl);
  const contentSecurityPolicy = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    // Vite may inline small self-hosted font subsets as data: URLs.
    "font-src 'self' data:",
    "connect-src 'self' " + apiOrigin,
    "manifest-src 'self'",
    "worker-src 'self'",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

  return [
    `add_header Content-Security-Policy "${contentSecurityPolicy}" always;`,
    'add_header X-Content-Type-Options "nosniff" always;',
    'add_header X-Frame-Options "DENY" always;',
    'add_header Referrer-Policy "strict-origin-when-cross-origin" always;',
    'add_header Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=(), usb=()" always;',
    'add_header Strict-Transport-Security "max-age=31536000" always;',
    "",
  ].join("\n");
}
