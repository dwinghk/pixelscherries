import { z } from "zod";
import { parseApiBaseUrl } from "@/lib/api-url";
import { getApiBaseUrl } from "./api-config";
import { roleSchema, userStatusSchema, type Role, type User } from "./types";

export type AuthErrorCode =
  | "invalid_credentials"
  | "account_disabled"
  | "rate_limited"
  | "network_error"
  | "invalid_response"
  | "server_error"
  | "validation_error"
  | "unauthorized"
  | "business_unavailable"
  | "wrong_login_role";

export type ApiFetch = (path: string, init?: RequestInit) => Promise<Response>;

export class AuthApiError extends Error {
  readonly code: AuthErrorCode;

  constructor(code: AuthErrorCode) {
    super("Authentication request failed");
    this.name = "AuthApiError";
    this.code = code;
  }
}

export interface AuthClient {
  login(email: string, password: string, requiredRole?: Role): Promise<User>;
  restore(): Promise<User | null>;
  logout(): Promise<void>;
  me(): Promise<User>;
  authorizedFetch(path: string, init?: RequestInit): Promise<Response>;
}

const apiUserSchema = z
  .object({
    id: z.string().uuid(),
    name: z.string().min(1),
    email: z.string().email(),
    role: roleSchema,
    status: userStatusSchema,
    business_id: z.string().uuid().nullable(),
    business_name: z.string().min(1).nullable(),
    staff_id: z.string().uuid().nullable(),
  })
  .transform(
    (user): User => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      businessId: user.business_id,
      businessName: user.business_name,
      staffId: user.staff_id,
    })
  );

const authEnvelopeSchema = z.object({
  data: z.object({
    access_token: z.string().min(1),
    token_type: z.literal("Bearer"),
    expires_in: z.number().int().positive(),
    user: apiUserSchema,
  }),
});

const meEnvelopeSchema = z.object({
  data: z.object({ user: apiUserSchema }),
});

const errorEnvelopeSchema = z.object({
  error: z.object({
    code: z.string(),
    message: z.string(),
    request_id: z.string(),
  }),
});

function mapErrorCode(status: number, backendCode?: string): AuthErrorCode {
  switch (backendCode) {
    case "invalid_credentials":
    case "account_disabled":
    case "business_unavailable":
    case "wrong_login_role":
    case "rate_limited":
    case "validation_error":
      return backendCode;
    default:
      if (status === 401) return "unauthorized";
      if (status === 400) return "validation_error";
      return "server_error";
  }
}

export class HttpAuthClient implements AuthClient {
  private readonly baseUrl: string;
  private accessToken: string | null = null;
  private refreshInFlight: Promise<User | null> | null = null;

  constructor(baseUrl: string) {
    this.baseUrl = parseApiBaseUrl(baseUrl);
  }

  private apiUrl(path: string): string {
    return `${this.baseUrl}/api/v1${path}`;
  }

  private async request(path: string, init: RequestInit): Promise<Response> {
    try {
      return await fetch(this.apiUrl(path), { cache: "no-store", ...init });
    } catch {
      throw new AuthApiError("network_error");
    }
  }

  private async readJson(response: Response): Promise<unknown> {
    try {
      return await response.json();
    } catch {
      throw new AuthApiError("invalid_response");
    }
  }

  private async errorFromResponse(response: Response): Promise<AuthApiError> {
    let backendCode: string | undefined;
    try {
      const parsed = errorEnvelopeSchema.safeParse(await response.json());
      if (parsed.success) backendCode = parsed.data.error.code;
    } catch {
      // The HTTP status still gives us a safe, generic classification.
    }
    return new AuthApiError(mapErrorCode(response.status, backendCode));
  }

  private async parseAuth(response: Response): Promise<User> {
    const parsed = authEnvelopeSchema.safeParse(await this.readJson(response));
    if (!parsed.success) {
      this.accessToken = null;
      throw new AuthApiError("invalid_response");
    }
    this.accessToken = parsed.data.data.access_token;
    return parsed.data.data.user;
  }

  async login(email: string, password: string, requiredRole?: Role): Promise<User> {
    const response = await this.request("/auth/login", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        email: email.trim(),
        password,
        ...(requiredRole ? { role: requiredRole } : {}),
      }),
    });
    if (!response.ok) throw await this.errorFromResponse(response);
    return this.parseAuth(response);
  }

  async restore(): Promise<User | null> {
    return this.refresh();
  }

  private refresh(): Promise<User | null> {
    if (this.refreshInFlight) return this.refreshInFlight;
    this.refreshInFlight = this.performRefresh().finally(() => {
      this.refreshInFlight = null;
    });
    return this.refreshInFlight;
  }

  private async performRefresh(): Promise<User | null> {
    const execute = async (): Promise<User | null> => {
      const response = await this.request("/auth/refresh", {
        method: "POST",
        credentials: "include",
        headers: { Accept: "application/json" },
      });
      if (response.status === 401) {
        this.accessToken = null;
        return null;
      }
      if (!response.ok) throw await this.errorFromResponse(response);
      return this.parseAuth(response);
    };

    const locks = typeof navigator === "undefined" ? undefined : navigator.locks;
    if (locks?.request) return locks.request("bookingsys-auth-refresh", () => execute());
    return execute();
  }

  async logout(): Promise<void> {
    const response = await this.request("/auth/logout", {
      method: "POST",
      credentials: "include",
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw await this.errorFromResponse(response);
    this.accessToken = null;
  }

  private async requestWithToken(path: string, init: RequestInit, token: string): Promise<Response> {
    const headers = new Headers(init.headers);
    headers.set("Authorization", `Bearer ${token}`);
    headers.set("Accept", "application/json");
    return this.request(path, { ...init, headers });
  }

  private async authorizedRequest(path: string, init: RequestInit): Promise<Response> {
    if (!this.accessToken) {
      const user = await this.refresh();
      if (!user) throw new AuthApiError("unauthorized");
    }
    if (!this.accessToken) throw new AuthApiError("unauthorized");

    let response = await this.requestWithToken(path, init, this.accessToken);
    if (response.status !== 401) return response;

    const user = await this.refresh();
    if (!user || !this.accessToken) throw new AuthApiError("unauthorized");
    response = await this.requestWithToken(path, init, this.accessToken);
    if (response.status === 401) throw new AuthApiError("unauthorized");
    return response;
  }

  async me(): Promise<User> {
    const response = await this.authorizedRequest("/me", { method: "GET" });
    if (!response.ok) throw await this.errorFromResponse(response);
    const parsed = meEnvelopeSchema.safeParse(await this.readJson(response));
    if (!parsed.success) throw new AuthApiError("invalid_response");
    return parsed.data.data.user;
  }

  authorizedFetch(path: string, init: RequestInit = {}): Promise<Response> {
    return this.authorizedRequest(path, init);
  }
}

export function createHttpAuthClient(baseUrl?: string): AuthClient {
  return new HttpAuthClient(baseUrl ?? getApiBaseUrl());
}
