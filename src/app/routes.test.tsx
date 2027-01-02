import { act, render, screen } from "@testing-library/react";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { initI18n } from "@/i18n";
import type { AuthClient } from "@/features/auth/api";
import type { User } from "@/features/auth/types";
import { createFakeAuthClient, testUserByRole } from "@/test/auth-fixtures";
import { adminJsonResponse, createAdminFetch } from "@/test/admin-fixtures";
import App from "./App";

beforeAll(async () => {
  await initI18n("en");
});

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
});

function renderApp(path: string, client: AuthClient = createFakeAuthClient()) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App authClient={client} />
    </MemoryRouter>
  );
}

function restored(role: Parameters<typeof testUserByRole>[0]): AuthClient {
  return createFakeAuthClient({ restore: async () => testUserByRole(role) });
}

describe("product routes", () => {
  it("sends an anonymous visitor to the login page", async () => {
    renderApp("/today");
    expect(await screen.findByRole("heading", { name: "Team Desk" })).toBeInTheDocument();
    expect(screen.queryByTestId("today-page")).not.toBeInTheDocument();
  });

  it.each([
    ["/login", "Team Desk"],
    ["/login/super-hq", "HQ Console"],
    ["/login/office", "Business Office"],
  ])("renders the login portal at %s", async (path, heading) => {
    renderApp(path);
    expect(await screen.findByRole("heading", { name: heading })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("redirects the old crew login URL to /login", async () => {
    renderApp("/login/crew");
    expect(await screen.findByRole("heading", { name: "Team Desk" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("waits on the loading screen while the session is restored", async () => {
    let resolveRestore!: (user: User | null) => void;
    const restore = vi.fn(
      () =>
        new Promise<User | null>((resolve) => {
          resolveRestore = resolve;
        })
    );
    renderApp("/today", createFakeAuthClient({ restore }));

    expect(screen.getByTestId("auth-loading")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Team Desk" })).not.toBeInTheDocument();
    expect(screen.queryByTestId("today-page")).not.toBeInTheDocument();

    await act(async () => {
      resolveRestore(testUserByRole("shop_admin"));
    });
    expect(await screen.findByTestId("today-page")).toBeInTheDocument();
  });

  it("lands a shop admin on Today with the product shell", async () => {
    renderApp("/today", restored("shop_admin"));
    expect(await screen.findByTestId("today-page")).toBeInTheDocument();
    expect(screen.getByTestId("product-shell")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Booking" })).toBeInTheDocument();
  });

  it("redirects staff away from admin-only pages", async () => {
    renderApp("/services", restored("staff"));
    expect(await screen.findByTestId("today-page")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Services" })).not.toBeInTheDocument();
  });

  it("keeps a super admin inside the platform area", async () => {
    renderApp("/today", restored("super_admin"));
    expect(await screen.findByRole("heading", { name: "Overview" })).toBeInTheDocument();
    expect(screen.queryByTestId("today-page")).not.toBeInTheDocument();
  });

  it("redirects a shop admin away from the platform area", async () => {
    renderApp("/admin", restored("shop_admin"));
    expect(await screen.findByTestId("today-page")).toBeInTheDocument();
  });

  it("renders the real audit log route for a super admin", async () => {
    const client = createFakeAuthClient({
      restore: async () => testUserByRole("super_admin"),
      authorizedFetch: createAdminFetch(() =>
        adminJsonResponse({
          data: { items: [], page: 1, per_page: 20, total: 0, total_pages: 0 },
        })
      ),
    });
    renderApp("/admin/audit", client);

    expect(await screen.findByRole("heading", { name: "Audit log" })).toBeInTheDocument();
    expect(await screen.findByText("No audit entries found.")).toBeInTheDocument();
  });

  it("redirects a shop admin away from the audit log", async () => {
    renderApp("/admin/audit", restored("shop_admin"));
    expect(await screen.findByTestId("today-page")).toBeInTheDocument();
  });

  it("renders a not-found page for unknown paths", async () => {
    renderApp("/does-not-exist");
    expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  });
});
