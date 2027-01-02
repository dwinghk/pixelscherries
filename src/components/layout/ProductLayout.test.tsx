import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ToastProvider } from "@/components/ui/toast-provider";
import { initI18n } from "@/i18n";
import { AuthApiError, type AuthClient } from "@/features/auth/api";
import { AuthProvider } from "@/features/auth/AuthContext";
import type { User } from "@/features/auth/types";
import { TEST_USERS, createFakeAuthClient, testUserByRole } from "@/test/auth-fixtures";
import { ProductLayout } from "./ProductLayout";

beforeAll(async () => {
  await initI18n("en");
});

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  delete document.documentElement.dataset.accent;
});

function renderShell(user: User, initialPath = "/today", client: AuthClient = createFakeAuthClient()) {
  return render(
    <ThemeProvider>
      <LocaleProvider>
        <ToastProvider>
          <AuthProvider client={client} initialUser={user}>
            <MemoryRouter initialEntries={[initialPath]}>
              <Routes>
                <Route path="/login" element={<div>Login destination</div>} />
                <Route element={<ProductLayout />}>
                  <Route path="/today" element={<div>Today content</div>} />
                  <Route path="/services" element={<div>Services content</div>} />
                </Route>
              </Routes>
            </MemoryRouter>
          </AuthProvider>
        </ToastProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}

describe("ProductLayout", () => {
  it("shows shop-admin navigation including the admin group", () => {
    renderShell(testUserByRole("shop_admin"));
    for (const name of ["Booking", "Inbox", "Calendar", "Clients", "Services", "Staff", "Templates", "Settings"]) {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    }
    expect(screen.queryByRole("link", { name: "Businesses" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Booking" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("Today content")).toBeInTheDocument();
  });

  it("hides the admin group from staff", () => {
    renderShell(testUserByRole("staff"));
    for (const name of ["Booking", "Inbox", "Calendar", "Clients"]) {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    }
    for (const name of ["Services", "Staff", "Templates", "Settings"]) {
      expect(screen.queryByRole("link", { name })).not.toBeInTheDocument();
    }
  });

  it("shows platform navigation to a super admin", () => {
    renderShell(testUserByRole("super_admin"), "/services");
    for (const name of ["Overview", "Businesses", "Audit log"]) {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    }
    expect(screen.queryByRole("link", { name: "Booking" })).not.toBeInTheDocument();
    expect(within(screen.getByRole("banner")).getByText("pixelscherries")).toBeInTheDocument();
  });

  it("forces the forest accent", () => {
    renderShell(testUserByRole("shop_admin"));
    expect(document.documentElement.dataset.accent).toBe("forest");
  });

  it("switches the interface language to Traditional Chinese", async () => {
    const user = userEvent.setup();
    renderShell(TEST_USERS[0]);
    await user.click(screen.getByRole("button", { name: "Language" }));
    expect(await screen.findByRole("link", { name: "預約" })).toBeInTheDocument();
    expect(screen.getByText("Today content")).toBeInTheDocument();
  });

  it("signs out to the login page", async () => {
    const user = userEvent.setup();
    renderShell(TEST_USERS[0]);
    await user.click(screen.getByRole("button", { name: "Account" }));
    await user.click(await screen.findByRole("menuitem", { name: "Sign out" }));
    expect(await screen.findByText("Login destination")).toBeInTheDocument();
  });

  it("stays signed in and reports a failed server logout", async () => {
    const user = userEvent.setup();
    const client = createFakeAuthClient({
      logout: async () => {
        throw new AuthApiError("network_error");
      },
    });
    renderShell(testUserByRole("shop_admin"), "/today", client);

    await user.click(screen.getByRole("button", { name: "Account" }));
    await user.click(await screen.findByRole("menuitem", { name: "Sign out" }));

    expect(await screen.findByText("Could not sign out. Please try again.")).toBeInTheDocument();
    expect(screen.getByText("Today content")).toBeInTheDocument();
    expect(screen.queryByText("Login destination")).not.toBeInTheDocument();
  });

  it("opens the mobile drawer and closes it with Escape", async () => {
    const user = userEvent.setup();
    renderShell(TEST_USERS[0]);
    expect(screen.getByRole("complementary")).toHaveAttribute("data-state", "closed");
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("complementary")).toHaveAttribute("data-state", "open");
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.getByRole("complementary")).toHaveAttribute("data-state", "closed");
    });
  });
});
