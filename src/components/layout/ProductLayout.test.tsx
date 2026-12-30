import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ToastProvider } from "@/components/ui/toast-provider";
import { initI18n } from "@/i18n";
import { AuthProvider } from "@/features/auth/AuthContext";
import { DEMO_USERS, demoUserByRole } from "@/features/auth/mock-users";
import type { User } from "@/features/auth/types";
import { ProductLayout } from "./ProductLayout";

beforeAll(async () => {
  await initI18n("en");
});

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  delete document.documentElement.dataset.accent;
});

function renderShell(user: User, initialPath = "/today") {
  return render(
    <ThemeProvider>
      <LocaleProvider>
        <ToastProvider>
          <AuthProvider initialUser={user}>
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
    renderShell(demoUserByRole("shop_admin")!);
    for (const name of ["Today", "Inbox", "Calendar", "Clients", "Services", "Staff", "Templates", "Settings"]) {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    }
    expect(screen.queryByRole("link", { name: "Businesses" })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Today" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByText("Today content")).toBeInTheDocument();
  });

  it("hides the admin group from staff", () => {
    renderShell(demoUserByRole("staff")!);
    for (const name of ["Today", "Inbox", "Calendar", "Clients"]) {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    }
    for (const name of ["Services", "Staff", "Templates", "Settings"]) {
      expect(screen.queryByRole("link", { name })).not.toBeInTheDocument();
    }
  });

  it("shows platform navigation to a super admin", () => {
    renderShell(demoUserByRole("super_admin")!, "/services");
    for (const name of ["Overview", "Businesses", "Audit log"]) {
      expect(screen.getByRole("link", { name })).toBeInTheDocument();
    }
    expect(screen.queryByRole("link", { name: "Today" })).not.toBeInTheDocument();
  });

  it("forces the forest accent", () => {
    renderShell(demoUserByRole("shop_admin")!);
    expect(document.documentElement.dataset.accent).toBe("forest");
  });

  it("switches the interface language to Traditional Chinese", async () => {
    const user = userEvent.setup();
    renderShell(DEMO_USERS[0]);
    await user.click(screen.getByRole("button", { name: "Language" }));
    expect(await screen.findByRole("link", { name: "今日" })).toBeInTheDocument();
    expect(screen.getByText("Today content")).toBeInTheDocument();
  });

  it("signs out to the login page", async () => {
    const user = userEvent.setup();
    renderShell(DEMO_USERS[0]);
    await user.click(screen.getByRole("button", { name: "Account" }));
    await user.click(await screen.findByRole("menuitem", { name: "Sign out" }));
    expect(await screen.findByText("Login destination")).toBeInTheDocument();
  });

  it("opens the mobile drawer and closes it with Escape", async () => {
    const user = userEvent.setup();
    renderShell(DEMO_USERS[0]);
    expect(screen.getByRole("complementary")).toHaveAttribute("data-state", "closed");
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    expect(screen.getByRole("complementary")).toHaveAttribute("data-state", "open");
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.getByRole("complementary")).toHaveAttribute("data-state", "closed");
    });
  });
});
