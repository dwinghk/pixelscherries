import type { ReactNode } from "react";
import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { AuthProvider } from "@/features/auth/AuthContext";
import type { ApiFetch } from "@/features/auth/api";
import { createFakeAuthClient, testUserByRole } from "@/test/auth-fixtures";
import { AdminApiError } from "./api";
import { useAdminQuery } from "./useAdminQuery";

function wrapper({ children }: { children: ReactNode }) {
  return (
    <AuthProvider
      client={createFakeAuthClient()}
      initialUser={testUserByRole("super_admin")}
    >
      {children}
    </AuthProvider>
  );
}

describe("useAdminQuery", () => {
  it("loads data and exposes the abort signal", async () => {
    const load = vi.fn(async (apiFetch: ApiFetch, signal: AbortSignal) => {
      expect(apiFetch).toEqual(expect.any(Function));
      expect(signal).toBeInstanceOf(AbortSignal);
      return "loaded";
    });
    const { result } = renderHook(() => useAdminQuery(load, []), { wrapper });

    await waitFor(() => expect(result.current.data).toBe("loaded"));
    expect(result.current.loading).toBe(false);
    expect(result.current.error).toBeNull();
    expect(load).toHaveBeenCalledTimes(1);
    expect(load.mock.calls[0][1]).toBeInstanceOf(AbortSignal);
  });

  it("attaches the abort signal to admin API requests", async () => {
    let seenSignal: AbortSignal | undefined;
    const authorizedFetch: ApiFetch = async (_path, init) => {
      seenSignal = init?.signal ?? undefined;
      return new Response(JSON.stringify({ data: { ok: true } }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };
    const customWrapper = ({ children }: { children: ReactNode }) => (
      <AuthProvider
        client={createFakeAuthClient({ authorizedFetch })}
        initialUser={testUserByRole("super_admin")}
      >
        {children}
      </AuthProvider>
    );
    const load = (apiFetch: ApiFetch) =>
      apiFetch("/admin/probe").then((response) => response.json());
    const { result } = renderHook(() => useAdminQuery(load, []), { wrapper: customWrapper });

    await waitFor(() => expect(result.current.data).toEqual({ data: { ok: true } }));
    expect(seenSignal).toBeInstanceOf(AbortSignal);
  });

  it("exposes an error and reloads", async () => {
    const load = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new AdminApiError("network_error", 0))
      .mockResolvedValueOnce("recovered");
    const { result } = renderHook(() => useAdminQuery(load, []), { wrapper });

    await waitFor(() => expect(result.current.error?.code).toBe("network_error"));
    await act(async () => {
      result.current.reload();
    });
    await waitFor(() => expect(result.current.data).toBe("recovered"));
    expect(result.current.error).toBeNull();
  });

  it("ignores a stale response after the dependencies change", async () => {
    let resolveFirst!: (value: string) => void;
    let resolveSecond!: (value: string) => void;
    const first = new Promise<string>((resolve) => {
      resolveFirst = resolve;
    });
    const second = new Promise<string>((resolve) => {
      resolveSecond = resolve;
    });
    const load = (apiFetch: ApiFetch, signal: AbortSignal, query: string) => {
      void apiFetch;
      void signal;
      return query === "first" ? first : second;
    };

    const { result, rerender } = renderHook(
      ({ query }) => useAdminQuery((apiFetch, signal) => load(apiFetch, signal, query), [query]),
      { initialProps: { query: "first" }, wrapper }
    );
    rerender({ query: "second" });
    await act(async () => {
      resolveSecond("second result");
    });
    await waitFor(() => expect(result.current.data).toBe("second result"));
    await act(async () => {
      resolveFirst("first result");
    });
    expect(result.current.data).toBe("second result");
  });
});
