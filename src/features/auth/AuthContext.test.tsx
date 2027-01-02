import { StrictMode, type ReactNode } from "react";
import { act, renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthApiError, type AuthClient } from "./api";
import { AuthProvider, useAuth } from "./AuthContext";
import type { User } from "./types";
import { TEST_PASSWORD, createFakeAuthClient, testUserByRole } from "@/test/auth-fixtures";

function makeWrapper(client: AuthClient, initialUser?: User | null) {
  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <AuthProvider client={client} initialUser={initialUser}>
        {children}
      </AuthProvider>
    );
  };
}

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

describe("AuthProvider", () => {
  it("restores a session and transitions from loading to authenticated", async () => {
    const admin = testUserByRole("shop_admin");
    let resolveRestore!: (user: User | null) => void;
    const restore = vi.fn(
      () =>
        new Promise<User | null>((resolve) => {
          resolveRestore = resolve;
        })
    );
    const client = createFakeAuthClient({ restore });
    const { result } = renderHook(() => useAuth(), { wrapper: makeWrapper(client) });

    expect(result.current.status).toBe("loading");
    expect(result.current.user).toBeNull();

    await act(async () => {
      resolveRestore(admin);
    });

    await waitFor(() => expect(result.current.status).toBe("authenticated"));
    expect(result.current.user).toEqual(admin);
    expect(localStorage.length).toBe(0);
    expect(sessionStorage.length).toBe(0);
  });

  it("treats a missing session and a failed restore as signed out", async () => {
    const missing = createFakeAuthClient({ restore: async () => null });
    const first = renderHook(() => useAuth(), { wrapper: makeWrapper(missing) });
    await waitFor(() => expect(first.result.current.status).toBe("unauthenticated"));
    expect(first.result.current.user).toBeNull();

    const failing = createFakeAuthClient({
      restore: async () => {
        throw new AuthApiError("network_error");
      },
    });
    const second = renderHook(() => useAuth(), { wrapper: makeWrapper(failing) });
    await waitFor(() => expect(second.result.current.status).toBe("unauthenticated"));
    expect(second.result.current.user).toBeNull();
  });

  it("uses an injected initial user without calling restore", () => {
    const admin = testUserByRole("shop_admin");
    const restore = vi.fn(async () => null);
    const client = createFakeAuthClient({ restore });

    const { result } = renderHook(() => useAuth(), {
      wrapper: makeWrapper(client, admin),
    });

    expect(result.current.status).toBe("authenticated");
    expect(result.current.user).toEqual(admin);
    expect(restore).not.toHaveBeenCalled();
  });

  it("starts a missing-session render without waiting for a network call", () => {
    const restore = vi.fn(async () => null);
    const client = createFakeAuthClient({ restore });

    const { result } = renderHook(() => useAuth(), {
      wrapper: makeWrapper(client, null),
    });

    expect(result.current.status).toBe("unauthenticated");
    expect(restore).not.toHaveBeenCalled();
  });

  it("calls restore once even under StrictMode effect double-invocation", async () => {
    const admin = testUserByRole("shop_admin");
    let resolveRestore!: (user: User | null) => void;
    const restore = vi.fn(
      () =>
        new Promise<User | null>((resolve) => {
          resolveRestore = resolve;
        })
    );
    const client = createFakeAuthClient({ restore });
    const wrapper = ({ children }: { children: ReactNode }) => (
      <StrictMode>
        <AuthProvider client={client}>{children}</AuthProvider>
      </StrictMode>
    );
    const { result } = renderHook(() => useAuth(), { wrapper });

    expect(restore).toHaveBeenCalledTimes(1);
    await act(async () => {
      resolveRestore(admin);
    });
    await waitFor(() => expect(result.current.status).toBe("authenticated"));
  });

  it("logs in, updates state, and persists no session in Web Storage", async () => {
    const client = createFakeAuthClient();
    const { result } = renderHook(() => useAuth(), {
      wrapper: makeWrapper(client, null),
    });

    let outcome: Awaited<ReturnType<typeof result.current.login>> | undefined;
    await act(async () => {
      outcome = await result.current.login("admin@serenity.hk", TEST_PASSWORD);
    });

    expect(outcome?.ok).toBe(true);
    if (outcome?.ok) expect(outcome.user.email).toBe("admin@serenity.hk");
    expect(result.current.status).toBe("authenticated");
    expect(result.current.user?.role).toBe("shop_admin");
    expect(localStorage.length).toBe(0);
    expect(sessionStorage.length).toBe(0);
  });

  it("returns the API error code when login fails and stays signed out", async () => {
    const client = createFakeAuthClient({
      login: async () => {
        throw new AuthApiError("account_disabled");
      },
    });
    const { result } = renderHook(() => useAuth(), {
      wrapper: makeWrapper(client, null),
    });

    let outcome: Awaited<ReturnType<typeof result.current.login>> | undefined;
    await act(async () => {
      outcome = await result.current.login("admin@serenity.hk", "wrong");
    });

    expect(outcome).toEqual({ ok: false, error: "account_disabled" });
    expect(result.current.status).toBe("unauthenticated");
    expect(result.current.user).toBeNull();
  });

  it("clears the session only when server logout succeeds", async () => {
    const admin = testUserByRole("shop_admin");
    const client = createFakeAuthClient({
      logout: async () => {
        throw new AuthApiError("network_error");
      },
    });
    const { result } = renderHook(() => useAuth(), {
      wrapper: makeWrapper(client, admin),
    });

    let succeeded = true;
    await act(async () => {
      succeeded = await result.current.logout();
    });
    expect(succeeded).toBe(false);
    expect(result.current.user).toEqual(admin);
    expect(result.current.status).toBe("authenticated");

    const successfulClient = createFakeAuthClient({ logout: async () => {} });
    const second = renderHook(() => useAuth(), {
      wrapper: makeWrapper(successfulClient, admin),
    });
    await act(async () => {
      succeeded = await second.result.current.logout();
    });
    expect(succeeded).toBe(true);
    expect(second.result.current.user).toBeNull();
    expect(second.result.current.status).toBe("unauthenticated");
  });

  it("forwards apiFetch and clears the session on final unauthorized", async () => {
    const admin = testUserByRole("shop_admin");
    const authorizedFetch = vi.fn(async () => new Response("{}", { status: 200 }));
    const client = createFakeAuthClient({ authorizedFetch });
    const { result } = renderHook(() => useAuth(), {
      wrapper: makeWrapper(client, admin),
    });

    let response: Response | undefined;
    await act(async () => {
      response = await result.current.apiFetch("/admin/overview");
    });
    expect(response?.status).toBe(200);
    expect(authorizedFetch).toHaveBeenCalledWith("/admin/overview", undefined);

    const rejecting = createFakeAuthClient({
      authorizedFetch: async () => {
        throw new AuthApiError("unauthorized");
      },
    });
    const second = renderHook(() => useAuth(), {
      wrapper: makeWrapper(rejecting, admin),
    });
    await act(async () => {
      await expect(second.result.current.apiFetch("/admin/overview")).rejects.toMatchObject({
        code: "unauthorized",
      });
    });
    expect(second.result.current.user).toBeNull();
    expect(second.result.current.status).toBe("unauthenticated");
  });

  it("keeps the session when a protected call fails for a non-auth reason", async () => {
    const admin = testUserByRole("shop_admin");
    const client = createFakeAuthClient({
      authorizedFetch: async () => {
        throw new AuthApiError("server_error");
      },
    });
    const { result } = renderHook(() => useAuth(), {
      wrapper: makeWrapper(client, admin),
    });

    await expect(result.current.apiFetch("/admin/overview")).rejects.toMatchObject({
      code: "server_error",
    });
    expect(result.current.user).toEqual(admin);
    expect(result.current.status).toBe("authenticated");
  });
});
