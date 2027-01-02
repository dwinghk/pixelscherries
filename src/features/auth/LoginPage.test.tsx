import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { AuthApiError, type AuthClient } from "./api";
import { AuthProvider } from "./AuthContext";
import LoginPage from "./LoginPage";
import { initI18n } from "@/i18n";
import { createFakeAuthClient } from "@/test/auth-fixtures";

beforeAll(async () => {
  await initI18n("en");
});

beforeEach(() => {
  localStorage.clear();
});

function renderLogin(client: AuthClient = createFakeAuthClient(), path = "/login/office") {
  return render(
    <ThemeProvider>
      <LocaleProvider>
        <AuthProvider client={client} initialUser={null}>
          <MemoryRouter initialEntries={[path]}>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/login/super-hq" element={<LoginPage portal="super_admin" />} />
              <Route path="/login/office" element={<LoginPage portal="shop_admin" />} />
              <Route path="/login/crew" element={<LoginPage portal="staff" />} />
              <Route path="/today" element={<div>Today destination</div>} />
              <Route path="/admin" element={<div>Admin destination</div>} />
            </Routes>
          </MemoryRouter>
        </AuthProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}

describe("LoginPage", () => {
  it("shows the three portal choices at /login", () => {
    renderLogin(createFakeAuthClient(), "/login");

    expect(screen.getByRole("heading", { name: "Choose your sign-in" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /HQ Console/ })).toHaveAttribute("href", "/login/super-hq");
    expect(screen.getByRole("link", { name: /Business Office/ })).toHaveAttribute("href", "/login/office");
    expect(screen.getByRole("link", { name: /Team Desk/ })).toHaveAttribute("href", "/login/crew");
    expect(screen.queryByLabelText("Email")).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Password")).not.toBeInTheDocument();
  });

  it.each([
    ["/login/super-hq", "HQ Console", "Sign in to manage the platform."],
    ["/login/office", "Business Office", "Sign in to manage your company."],
    ["/login/crew", "Team Desk", "Sign in to open your team workspace."],
  ])("renders the %s sign-in form", (path, heading, subtitle) => {
    renderLogin(createFakeAuthClient(), path);

    expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    expect(screen.getByText(subtitle)).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
    expect(screen.queryByText("Demo accounts")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Use / })).not.toBeInTheDocument();
  });

  it("validates empty fields", async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Enter your email.")).toBeInTheDocument();
    expect(screen.getByText("Enter your password.")).toBeInTheDocument();
  });

  it("shows an error for wrong credentials", async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.type(screen.getByLabelText("Email"), "admin@serenity.hk");
    await user.type(screen.getByLabelText("Password"), "wrong-password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Email or password is incorrect.")).toBeInTheDocument();
  });

  it.each([
    ["account_disabled", "This account is disabled."],
    ["business_unavailable", "This business is currently unavailable."],
    ["wrong_login_role", "This account cannot sign in from this login page."],
    ["rate_limited", "Too many sign-in attempts. Please wait a moment and try again."],
    ["network_error", "Cannot reach the server. Check your connection and try again."],
  ] as const)("shows the %s login message", async (code, message) => {
    const user = userEvent.setup();
    const client = createFakeAuthClient({
      login: async () => {
        throw new AuthApiError(code);
      },
    });
    renderLogin(client);
    await user.type(screen.getByLabelText("Email"), "admin@serenity.hk");
    await user.type(screen.getByLabelText("Password"), "password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText(message)).toBeInTheDocument();
  });

  it("shows a generic message for an unexpected API failure", async () => {
    const user = userEvent.setup();
    const client = createFakeAuthClient({
      login: async () => {
        throw new AuthApiError("invalid_response");
      },
    });
    renderLogin(client);
    await user.type(screen.getByLabelText("Email"), "admin@serenity.hk");
    await user.type(screen.getByLabelText("Password"), "password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Something went wrong. Please try again.")).toBeInTheDocument();
  });

  it("lands a company admin on Today from the office portal", async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.type(screen.getByLabelText("Email"), "admin@serenity.hk");
    await user.type(screen.getByLabelText("Password"), "password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Today destination")).toBeInTheDocument();
  });

  it("lands a super admin on the platform area from the HQ portal", async () => {
    const user = userEvent.setup();
    renderLogin(createFakeAuthClient(), "/login/super-hq");
    await user.type(screen.getByLabelText("Email"), "super@platform.hk");
    await user.type(screen.getByLabelText("Password"), "password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Admin destination")).toBeInTheDocument();
  });

  it("lands staff on Today from the crew portal", async () => {
    const user = userEvent.setup();
    renderLogin(createFakeAuthClient(), "/login/crew");
    await user.type(screen.getByLabelText("Email"), "staff@serenity.hk");
    await user.type(screen.getByLabelText("Password"), "password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Today destination")).toBeInTheDocument();
  });

  it("rejects another level's account on the wrong portal", async () => {
    const user = userEvent.setup();
    renderLogin(createFakeAuthClient(), "/login/super-hq");
    await user.type(screen.getByLabelText("Email"), "admin@serenity.hk");
    await user.type(screen.getByLabelText("Password"), "password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("This account cannot sign in from this login page.")).toBeInTheDocument();
    expect(screen.queryByText("Admin destination")).not.toBeInTheDocument();
  });
});
