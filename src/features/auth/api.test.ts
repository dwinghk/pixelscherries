import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AuthApiError, HttpAuthClient, createHttpAuthClient } from "./api";
import type { User } from "./types";

const baseUrl = "https://api.example.test";
const tokenOne = "access-token-one";
const tokenTwo = "access-token-two";

const userJson = {
  id: "01a2cb1d-2da1-7e0d-b70f-61b25656a6aa",
  name: "May Wong",
  email: "admin@serenity.hk",
  role: "shop_admin",
  status: "active",
  business_id: "01a2cb1c-38c5-7c4c-93b5-4ccc3b1a93c8",
  business_name: "Serenity Massage",
  staff_id: null,
};

interface AuthPayload {
  access_token: string;
  token_type: string;
  expires_in: number;
  user: typeof userJson;
}

function authPayload(accessToken = tokenOne): { data: AuthPayload } {
  return {
    data: {
      access_token: accessToken,
      token_type: "Bearer",
      expires_in: 900,
      user: userJson,
    },
  };
}

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function errorResponse(status: number, code: string): Response {
  return jsonResponse(
    {
      error: {
        code,
        message: "backend detail that must not reach the UI",
        request_id: "01a2cb1d-0000-7000-8000-000000000001",
      },
    },
    status
  );
}

function requestAt(mock: ReturnType<typeof vi.fn>, index: number): [string, RequestInit] {
  const call = mock.mock.calls[index];
  if (!call) throw new Error(`missing fetch call ${index}`);
  return [String(call[0]), call[1] as RequestInit];
}

function header(init: RequestInit, name: string): string | null {
  return new Headers(init.headers).get(name);
}

let fetchMock: ReturnType<typeof vi.fn>;
const originalLocks = Object.getOwnPropertyDescriptor(navigator, "locks");

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  Reflect.deleteProperty(navigator, "locks");
  fetchMock = vi.fn();
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  if (originalLocks) Object.defineProperty(navigator, "locks", originalLocks);
  else Reflect.deleteProperty(navigator, "locks");
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("HttpAuthClient", () => {
  it("logs in with a credentialed JSON request and returns only the validated user", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(authPayload()));
    const client = new HttpAuthClient(baseUrl);

    const user = await client.login(" admin@serenity.hk ", "password");

    expect(user).toEqual({
      id: userJson.id,
      name: "May Wong",
      email: "admin@serenity.hk",
      role: "shop_admin",
      status: "active",
      businessId: userJson.business_id,
      businessName: "Serenity Massage",
      staffId: null,
    } satisfies User);
    expect(JSON.stringify(user)).not.toContain(tokenOne);

    const [url, init] = requestAt(fetchMock, 0);
    expect(url).toBe(`${baseUrl}/api/v1/auth/login`);
    expect(init.method).toBe("POST");
    expect(init.credentials).toBe("include");
    expect(init.cache).toBe("no-store");
    expect(header(init, "Content-Type")).toBe("application/json");
    expect(JSON.parse(String(init.body))).toEqual({
      email: "admin@serenity.hk",
      password: "password",
    });
    expect(localStorage.length).toBe(0);
    expect(sessionStorage.length).toBe(0);
  });

  it("sends the selected portal role with the login request", async () => {
    fetchMock.mockResolvedValueOnce(jsonResponse(authPayload()));
    const client = new HttpAuthClient(baseUrl);

    await client.login("admin@serenity.hk", "password", "shop_admin");

    const [, init] = requestAt(fetchMock, 0);
    expect(JSON.parse(String(init.body))).toEqual({
      email: "admin@serenity.hk",
      password: "password",
      role: "shop_admin",
    });
  });

  it("restores from the refresh cookie without an Authorization header and returns null on 401", async () => {
    const client = new HttpAuthClient(baseUrl);
    fetchMock.mockResolvedValueOnce(jsonResponse(authPayload(tokenTwo)));

    const user = await client.restore();
    expect(user?.email).toBe("admin@serenity.hk");
    const [url, init] = requestAt(fetchMock, 0);
    expect(url).toBe(`${baseUrl}/api/v1/auth/refresh`);
    expect(init.method).toBe("POST");
    expect(init.credentials).toBe("include");
    expect(init.cache).toBe("no-store");
    expect(header(init, "Authorization")).toBeNull();

    const expired = new HttpAuthClient(baseUrl);
    fetchMock.mockReset();
    fetchMock.mockResolvedValueOnce(errorResponse(401, "invalid_refresh_token"));
    await expect(expired.restore()).resolves.toBeNull();
  });

  it("logs out through the cookie endpoint", async () => {
    const client = new HttpAuthClient(baseUrl);
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 204 }));

    await client.logout();

    const [url, init] = requestAt(fetchMock, 0);
    expect(url).toBe(`${baseUrl}/api/v1/auth/logout`);
    expect(init.method).toBe("POST");
    expect(init.credentials).toBe("include");
    expect(init.cache).toBe("no-store");
    expect(init.body).toBeUndefined();
  });

  it("sends the bearer token to /me and refreshes once after a 401", async () => {
    const client = new HttpAuthClient(baseUrl);
    fetchMock
      .mockResolvedValueOnce(jsonResponse(authPayload(tokenOne)))
      .mockResolvedValueOnce(errorResponse(401, "unauthorized"))
      .mockResolvedValueOnce(jsonResponse(authPayload(tokenTwo)))
      .mockResolvedValueOnce(jsonResponse({ data: { user: userJson } }));

    await client.login("admin@serenity.hk", "password");
    const user = await client.me();
    expect(user).toEqual({
      id: userJson.id,
      name: "May Wong",
      email: "admin@serenity.hk",
      role: "shop_admin",
      status: "active",
      businessId: userJson.business_id,
      businessName: "Serenity Massage",
      staffId: null,
    });

    expect(fetchMock).toHaveBeenCalledTimes(4);
    const [firstMeUrl, firstMeInit] = requestAt(fetchMock, 1);
    expect(firstMeUrl).toBe(`${baseUrl}/api/v1/me`);
    expect(firstMeInit.credentials).toBeUndefined();
    expect(header(firstMeInit, "Authorization")).toBe(`Bearer ${tokenOne}`);

    const [refreshUrl, refreshInit] = requestAt(fetchMock, 2);
    expect(refreshUrl).toBe(`${baseUrl}/api/v1/auth/refresh`);
    expect(refreshInit.credentials).toBe("include");
    expect(header(refreshInit, "Authorization")).toBeNull();

    const [, secondMeInit] = requestAt(fetchMock, 3);
    expect(header(secondMeInit, "Authorization")).toBe(`Bearer ${tokenTwo}`);
  });

  it("exposes an authorized fetch for generic API paths with refresh-on-401", async () => {
    const client = new HttpAuthClient(baseUrl);
    fetchMock
      .mockResolvedValueOnce(jsonResponse(authPayload(tokenOne)))
      .mockResolvedValueOnce(errorResponse(401, "unauthorized"))
      .mockResolvedValueOnce(jsonResponse(authPayload(tokenTwo)))
      .mockResolvedValueOnce(jsonResponse({ data: { ok: true } }));

    await client.login("admin@serenity.hk", "password");
    const response = await client.authorizedFetch("/admin/overview");

    expect(response.status).toBe(200);
    expect(fetchMock).toHaveBeenCalledTimes(4);
    const [firstURL, firstInit] = requestAt(fetchMock, 1);
    expect(firstURL).toBe(`${baseUrl}/api/v1/admin/overview`);
    expect(header(firstInit, "Authorization")).toBe(`Bearer ${tokenOne}`);
    expect(firstInit.credentials).toBeUndefined();
    const [refreshURL, refreshInit] = requestAt(fetchMock, 2);
    expect(refreshURL).toBe(`${baseUrl}/api/v1/auth/refresh`);
    expect(refreshInit.credentials).toBe("include");
    const [, retryInit] = requestAt(fetchMock, 3);
    expect(header(retryInit, "Authorization")).toBe(`Bearer ${tokenTwo}`);
  });

  it("surfaces unauthorized after a failed refresh on a protected path", async () => {
    const client = new HttpAuthClient(baseUrl);
    fetchMock
      .mockResolvedValueOnce(jsonResponse(authPayload(tokenOne)))
      .mockResolvedValueOnce(errorResponse(401, "unauthorized"))
      .mockResolvedValueOnce(errorResponse(401, "invalid_refresh_token"));

    await client.login("admin@serenity.hk", "password");

    await expect(client.authorizedFetch("/admin/overview")).rejects.toMatchObject({
      code: "unauthorized",
    });
  });

  it("coalesces concurrent restores into one refresh request", async () => {
    const client = new HttpAuthClient(baseUrl);
    fetchMock.mockResolvedValueOnce(jsonResponse(authPayload()));

    const [first, second] = await Promise.all([client.restore(), client.restore()]);

    expect(first?.email).toBe("admin@serenity.hk");
    expect(second?.email).toBe("admin@serenity.hk");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("uses the named Web Lock around refresh rotation when available", async () => {
    const request = vi.fn((_name: string, callback: () => Promise<unknown>) => callback());
    Object.defineProperty(navigator, "locks", { configurable: true, value: { request } });
    fetchMock.mockResolvedValueOnce(jsonResponse(authPayload()));

    const client = new HttpAuthClient(baseUrl);
    await client.restore();

    expect(request).toHaveBeenCalledTimes(1);
    expect(request.mock.calls[0][0]).toBe("bookingsys-auth-refresh");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("serializes refresh rotation across clients sharing Web Locks", async () => {
    let releaseFirst!: () => void;
    const firstResponse = new Promise<Response>((resolve) => {
      releaseFirst = () => resolve(jsonResponse(authPayload(tokenOne)));
    });
    let signalFirstFetch!: () => void;
    const firstFetchStarted = new Promise<void>((resolve) => {
      signalFirstFetch = resolve;
    });

    let tail: Promise<unknown> = Promise.resolve();
    const request = vi.fn((_name: string, callback: () => Promise<unknown>) => {
      const run = tail.then(() => callback());
      tail = run.then(
        () => undefined,
        () => undefined
      );
      return run;
    });
    Object.defineProperty(navigator, "locks", { configurable: true, value: { request } });
    fetchMock.mockImplementationOnce(() => {
      signalFirstFetch();
      return firstResponse;
    });
    fetchMock.mockResolvedValueOnce(jsonResponse(authPayload(tokenTwo)));

    const firstClient = new HttpAuthClient(baseUrl);
    const secondClient = new HttpAuthClient(baseUrl);
    const first = firstClient.restore();
    const second = secondClient.restore();
    await firstFetchStarted;

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(request).toHaveBeenCalledTimes(2);

    releaseFirst();
    const [firstUser, secondUser] = await Promise.all([first, second]);
    expect(firstUser?.email).toBe("admin@serenity.hk");
    expect(secondUser?.email).toBe("admin@serenity.hk");
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it.each([
    [401, "invalid_credentials", "invalid_credentials"],
    [403, "account_disabled", "account_disabled"],
    [403, "business_unavailable", "business_unavailable"],
    [403, "wrong_login_role", "wrong_login_role"],
    [429, "rate_limited", "rate_limited"],
    [400, "validation_error", "validation_error"],
    [500, "internal_error", "server_error"],
  ])("maps a %i login failure to %s", async (status, backendCode, expectedCode) => {
    fetchMock.mockResolvedValueOnce(errorResponse(status, backendCode));
    const client = new HttpAuthClient(baseUrl);

    const error = await client.login("admin@serenity.hk", "password").catch((caught: unknown) => caught);

    expect(error).toBeInstanceOf(AuthApiError);
    expect((error as AuthApiError).code).toBe(expectedCode);
    expect((error as Error).message).not.toContain("backend detail");
  });

  it("maps network failures and malformed success payloads", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("network down"));
    const networkClient = new HttpAuthClient(baseUrl);
    await expect(networkClient.login("admin@serenity.hk", "password")).rejects.toMatchObject({
      code: "network_error",
    });

    fetchMock.mockResolvedValueOnce(
      jsonResponse({
        data: { ...authPayload().data, token_type: "NotBearer" },
      })
    );
    const malformedClient = new HttpAuthClient(baseUrl);
    await expect(malformedClient.login("admin@serenity.hk", "password")).rejects.toMatchObject({
      code: "invalid_response",
    });

    fetchMock.mockResolvedValueOnce(
      new Response("not json", { status: 200, headers: { "Content-Type": "application/json" } })
    );
    const brokenJsonClient = new HttpAuthClient(baseUrl);
    await expect(brokenJsonClient.restore()).rejects.toMatchObject({
      code: "invalid_response",
    });
  });

  it("can be created with the dev/test API base fallback", () => {
    expect(createHttpAuthClient()).toBeDefined();
  });
});
