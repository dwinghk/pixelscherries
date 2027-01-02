import { beforeAll, describe, expect, it } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { initI18n } from "@/i18n";
import { adminJsonResponse, createAdminFetch } from "@/test/admin-fixtures";
import { renderAdminPage } from "@/test/admin-page-helpers";
import AdminBusinessesPage from "./AdminBusinessesPage";

beforeAll(async () => {
  await initI18n("en");
});

const business = {
  id: "biz-1",
  name: "Serenity Massage",
  slug: "serenity-massage",
  phone: "+85221234567",
  whatsapp: "+85291234567",
  plan: "starter",
  status: "active",
  owner_name: "May Wong",
  owner_email: "admin@serenity.hk",
  staff_count: 2,
  created_at: "2027-01-01T00:00:00Z",
  updated_at: "2027-01-01T00:00:00Z",
};

describe("AdminBusinessesPage", () => {
  it("renders company contact/details and navigates to detail", async () => {
    const authorizedFetch = createAdminFetch(() =>
      adminJsonResponse({ data: { items: [business], page: 1, per_page: 20, total: 1, total_pages: 1 } })
    );
    renderAdminPage(<AdminBusinessesPage />, authorizedFetch);

    expect(await screen.findByRole("link", { name: "Serenity Massage" })).toHaveAttribute(
      "href",
      "/admin/businesses/biz-1"
    );
    expect(screen.getByText("+85221234567")).toBeInTheDocument();
    expect(screen.getByText("+85291234567")).toBeInTheDocument();
    expect(screen.getByText("May Wong")).toBeInTheDocument();
  });

  it("submits search and status filters to the API and resets the page", async () => {
    const calls: string[] = [];
    const authorizedFetch = createAdminFetch((path) => {
      calls.push(path);
      return adminJsonResponse({ data: { items: [], page: 1, per_page: 20, total: 0, total_pages: 0 } });
    });
    const user = userEvent.setup();
    renderAdminPage(<AdminBusinessesPage />, authorizedFetch);
    await waitFor(() => expect(calls).toContain("/admin/businesses?page=1&per_page=20"));

    await user.type(screen.getByPlaceholderText("Search name, phone, WhatsApp or owner"), "serenity");
    await user.click(screen.getByRole("button", { name: "Search" }));
    await waitFor(() =>
      expect(calls).toContain("/admin/businesses?q=serenity&page=1&per_page=20")
    );
    await user.click(screen.getByRole("button", { name: "Suspended" }));
    await waitFor(() =>
      expect(calls).toContain("/admin/businesses?q=serenity&status=suspended&page=1&per_page=20")
    );
    expect(await screen.findByText("No businesses found.")).toBeInTheDocument();
  });

  it("opens the new business dialog from the page header", async () => {
    const user = userEvent.setup();
    const authorizedFetch = createAdminFetch(() =>
      adminJsonResponse({ data: { items: [], page: 1, per_page: 20, total: 0, total_pages: 0 } })
    );
    renderAdminPage(<AdminBusinessesPage />, authorizedFetch);
    await user.click(screen.getByRole("button", { name: "New business" }));
    expect(await screen.findByRole("heading", { name: "New business" })).toBeInTheDocument();
  });
});
