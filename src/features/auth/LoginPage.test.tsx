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

function renderLogin(client: AuthClient = createFakeAuthClient()) {
  return render(
    <ThemeProvider>
      <LocaleProvider>
        <AuthProvider client={client} initialUser={null}>
          <MemoryRouter initialEntries={["/login"]}>
            <Routes>
              <Route path="/login" element={<LoginPage />} />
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
  it("renders the sign-in form and no mock-account shortcuts", () => {
    renderLogin();
    expect(screen.getByRole("heading", { name: "Sign in" })).toBeInTheDocument();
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

  it("lands a shop admin on Today", async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.type(screen.getByLabelText("Email"), "admin@serenity.hk");
    await user.type(screen.getByLabelText("Password"), "password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Today destination")).toBeInTheDocument();
  });

  it("lands a super admin on the platform area", async () => {
    const user = userEvent.setup();
    renderLogin();
    await user.type(screen.getByLabelText("Email"), "super@platform.hk");
    await user.type(screen.getByLabelText("Password"), "password");
    await user.click(screen.getByRole("button", { name: "Sign in" }));
    expect(await screen.findByText("Admin destination")).toBeInTheDocument();
  });
});
