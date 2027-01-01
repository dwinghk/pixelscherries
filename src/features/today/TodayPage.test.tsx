import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import { ToastProvider } from "@/components/ui/toast-provider";
import { initI18n } from "@/i18n";
import { storage } from "@/lib/storage";
import { AuthProvider } from "@/features/auth/AuthContext";
import { demoUserByRole } from "@/features/auth/mock-users";
import type { Role, User } from "@/features/auth/types";
import TodayPage from "./TodayPage";

beforeAll(async () => {
  await initI18n("en");
});

beforeEach(() => {
  localStorage.clear();
});

function renderTodayAs(user: User) {
  return render(
    <ThemeProvider>
      <LocaleProvider>
        <ToastProvider>
          <AuthProvider initialUser={user}>
            <MemoryRouter initialEntries={["/today"]}>
              <Routes>
                <Route path="/today" element={<TodayPage />} />
              </Routes>
            </MemoryRouter>
          </AuthProvider>
        </ToastProvider>
      </LocaleProvider>
    </ThemeProvider>
  );
}

function renderToday(role: Role) {
  return renderTodayAs(demoUserByRole(role)!);
}

describe("TodayPage", () => {
  it("shows the shop admin the full day at a glance", () => {
    renderToday("shop_admin");
    expect(screen.getByRole("heading", { name: "Today" })).toBeInTheDocument();
    for (const label of [
      "Today's appointments",
      "Awaiting confirmation",
      "Unread inbox",
      "Links expiring soon",
    ]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
    const schedule = screen.getByTestId("today-schedule");
    expect(within(schedule).getByText("Anna Lee")).toBeInTheDocument();
    expect(within(schedule).getByText("Ben Chan")).toBeInTheDocument();
    expect(within(schedule).getAllByText("Confirmed").length).toBeGreaterThan(0);
    expect(screen.getByText("Diana Ho")).toBeInTheDocument();
    expect(screen.getByText("Ethan Lam")).toBeInTheDocument();
    expect(screen.getAllByText(/Expires in/)).toHaveLength(2);
    expect(screen.getByText(/Anna Lee confirmed a booking/)).toBeInTheDocument();
  });

  it("limits a staff member to their own schedule and proposals", () => {
    renderToday("staff");
    const schedule = screen.getByTestId("today-schedule");
    expect(within(schedule).getByText("Anna Lee")).toBeInTheDocument();
    expect(within(schedule).getByText("Chris Wong")).toBeInTheDocument();
    expect(within(schedule).queryByText("Ben Chan")).not.toBeInTheDocument();
    expect(screen.getByText("Diana Ho")).toBeInTheDocument();
    expect(screen.queryByText("Ethan Lam")).not.toBeInTheDocument();
    expect(screen.getByText("Completed")).toBeInTheDocument();
  });

  it("renders in Traditional Chinese when the locale is zh", async () => {
    storage.set("locale-v2", "zh");
    renderToday("shop_admin");
    expect(await screen.findByRole("heading", { name: "今日" })).toBeInTheDocument();
    expect(screen.getByText("今日預約")).toBeInTheDocument();
    expect(screen.getByText("今日行程")).toBeInTheDocument();
  });

  it("scopes staff to the signed-in therapist, not a fixed demo user", () => {
    const ken: User = {
      id: "usr_ken",
      name: "Ken Ng",
      email: "ken@serenity.hk",
      role: "staff",
      status: "active",
      businessId: "biz_serenity",
      businessName: "Serenity Massage",
      staffId: "staff_ken",
    };
    renderTodayAs(ken);
    const schedule = screen.getByTestId("today-schedule");
    expect(within(schedule).getByText("Ben Chan")).toBeInTheDocument();
    expect(within(schedule).queryByText("Anna Lee")).not.toBeInTheDocument();
    const waiting = screen.getByTestId("today-waiting");
    expect(within(waiting).getByText("Ethan Lam")).toBeInTheDocument();
    expect(within(waiting).queryByText("Diana Ho")).not.toBeInTheDocument();
  });
});
