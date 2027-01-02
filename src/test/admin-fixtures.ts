import type { ApiFetch } from "@/features/auth/api";

export function adminJsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

export function createAdminFetch(
  handler: (path: string, init?: RequestInit) => Response | Promise<Response>
): ApiFetch {
  return async (path, init) => handler(path, init);
}
