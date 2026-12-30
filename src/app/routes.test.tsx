import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { initI18n } from "@/i18n";
import { storage } from "@/lib/storage";
import { AUTH_SESSION_KEY } from "@/features/auth/AuthContext";
import { demoUserByRole } from "@/features/auth/mock-users";
import type { Role } from "@/features/auth/types";
import App from "./App";

beforeAll(async () => {
  await initI18n("en");
});

beforeEach(() => {
  localStorage.clear();
});

function seedSession(role: Role) {
  storage.set(AUTH_SESSION_KEY, demoUserByRole(role));
}

function renderApp(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

describe("product routes", () => {
  it("sends an anonymous visitor to the login page", async () => {
    renderApp("/today");
    expect(await screen.findByRole("heading", { name: "Sign in" })).toBeInTheDocument();
    expect(screen.queryByTestId("today-page")).not.toBeInTheDocument();
  });

  it("lands a shop admin on Today with the product shell", async () => {
    seedSession("shop_admin");
    renderApp("/today");
    expect(await screen.findByTestId("today-page")).toBeInTheDocument();
    expect(screen.getByTestId("product-shell")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Today" })).toBeInTheDocument();
  });

  it("redirects staff away from admin-only pages", async () => {
    seedSession("staff");
    renderApp("/services");
    expect(await screen.findByTestId("today-page")).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Services" })).not.toBeInTheDocument();
  });

  it("keeps a super admin inside the platform area", async () => {
    seedSession("super_admin");
    renderApp("/today");
    expect(await screen.findByRole("heading", { name: "Overview" })).toBeInTheDocument();
    expect(screen.queryByTestId("today-page")).not.toBeInTheDocument();
  });

  it("redirects a shop admin away from the platform area", async () => {
    seedSession("shop_admin");
    renderApp("/admin");
    expect(await screen.findByTestId("today-page")).toBeInTheDocument();
  });

  it("renders a not-found page for unknown paths", async () => {
    renderApp("/does-not-exist");
    expect(await screen.findByRole("heading", { name: "Page not found" })).toBeInTheDocument();
  });
});
