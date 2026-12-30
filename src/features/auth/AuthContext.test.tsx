import type { ReactNode } from "react";
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { storage } from "@/lib/storage";
import { AUTH_SESSION_KEY, AuthProvider, useAuth } from "./AuthContext";
import { DEMO_PASSWORD, DEMO_USERS } from "./mock-users";
import type { User } from "./types";

const wrapper = ({ children }: { children: ReactNode }) => <AuthProvider>{children}</AuthProvider>;

beforeEach(() => {
  localStorage.clear();
});

describe("AuthProvider", () => {
  it("signs in a demo user and persists the session", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    await act(async () => {
      const outcome = await result.current.login("ADMIN@Serenity.hk", DEMO_PASSWORD);
      expect(outcome.ok).toBe(true);
      if (outcome.ok) expect(outcome.user.role).toBe("shop_admin");
    });
    expect(result.current.user?.email).toBe("admin@serenity.hk");
    expect(storage.get<User>(AUTH_SESSION_KEY)?.email).toBe("admin@serenity.hk");
  });

  it("rejects a wrong password without setting a user", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    await act(async () => {
      const outcome = await result.current.login("admin@serenity.hk", "wrong");
      expect(outcome).toEqual({ ok: false, error: "invalid_credentials" });
    });
    expect(result.current.user).toBeNull();
    expect(storage.get(AUTH_SESSION_KEY)).toBeNull();
  });

  it("clears the persisted session on logout", async () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    await act(async () => {
      await result.current.login("staff@serenity.hk", DEMO_PASSWORD);
    });
    act(() => {
      result.current.logout();
    });
    expect(result.current.user).toBeNull();
    expect(storage.get(AUTH_SESSION_KEY)).toBeNull();
  });

  it("uses an injected initial user", () => {
    const admin = DEMO_USERS[0];
    const { result } = renderHook(() => useAuth(), {
      wrapper: ({ children }: { children: ReactNode }) => (
        <AuthProvider initialUser={admin}>{children}</AuthProvider>
      ),
    });
    expect(result.current.user?.id).toBe(admin.id);
  });

  it("treats a corrupted stored session as signed out", () => {
    storage.set(AUTH_SESSION_KEY, { id: 123, role: "owner" });
    const { result } = renderHook(() => useAuth(), { wrapper });
    expect(result.current.user).toBeNull();
  });
});
