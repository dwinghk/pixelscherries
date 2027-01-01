import { parseApiBaseUrl } from "@/lib/api-url";

/**
 * Public API origin baked into the browser bundle at build time. Missing
 * production configuration fails closed; local development/documentation
 * falls back to the Go API's default address.
 */
export function getApiBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL as string | undefined;
  if (configured) return parseApiBaseUrl(configured);
  if (import.meta.env.DEV || import.meta.env.MODE === "test") {
    return parseApiBaseUrl("http://localhost:8080");
  }
  throw new Error("VITE_API_BASE_URL is required for production builds");
}
