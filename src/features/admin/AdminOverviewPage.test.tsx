import { beforeAll, describe, expect, it } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { initI18n } from "@/i18n";
import { adminJsonResponse, createAdminFetch } from "@/test/admin-fixtures";
import { renderAdminPage } from "@/test/admin-page-helpers";
import AdminOverviewPage from "./AdminOverviewPage";

beforeAll(async () => {
  await initI18n("en");
});

const recent = {
  id: "biz-active",
  name: "Active Shop",
  slug: "active-shop",
  phone: "+85221234567",
  whatsapp: "+85291234567",
  plan: "starter",
  status: "active",
  owner_name: "Owner",
  owner_email: "owner@example.com",
  staff_count: 1,
  created_at: "2027-01-01T00:00:00Z",
  updated_at: "2027-01-01T00:00:00Z",
};

describe("AdminOverviewPage", () => {
  it("shows real counts, recent businesses and suspended attention items", async () => {
    const calls: string[] = [];
    const authorizedFetch = createAdminFetch((path) => {
      calls.push(path);
      if (path === "/admin/overview") {
        return adminJsonResponse({
          data: { counts: { active_businesses: 7, suspended_businesses: 4, clients: 11, staff: 5 } },
        });
      }
      if (path.includes("status=suspended")) {
        return adminJsonResponse({
          data: {
            items: [{ ...recent, id: "biz-suspended", name: "Suspended Shop", status: "suspended" }],
            page: 1,
            per_page: 5,
            total: 1,
            total_pages: 1,
          },
        });
      }
      return adminJsonResponse({
        data: { items: [recent], page: 1, per_page: 5, total: 1, total_pages: 1 },
      });
    });

    renderAdminPage(<AdminOverviewPage />, authorizedFetch);

    expect(await screen.findByText("7")).toBeInTheDocument();
    expect(screen.getByText("4")).toBeInTheDocument();
    expect(screen.getByText("11")).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("Active shops")).toBeInTheDocument();
    expect(screen.getByText("Bookings, messages and appointment revenue will appear when those modules are connected.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Active Shop" })).toHaveAttribute(
      "href",
      "/admin/businesses/biz-active"
    );
    expect(screen.getAllByRole("link", { name: "Suspended Shop" }).length).toBeGreaterThan(0);
    expect(calls).toContain("/admin/overview");
    expect(calls).toContain("/admin/businesses?page=1&per_page=5");
    expect(calls).toContain("/admin/businesses?status=suspended&page=1&per_page=5");
  });

  it("shows an error and recovers on retry", async () => {
    let fail = true;
    const authorizedFetch = createAdminFetch((path) => {
      if (fail) {
        return adminJsonResponse({ error: { code: "server_error", message: "x", request_id: "r" } }, 500);
      }
      if (path === "/admin/overview") {
        return adminJsonResponse({ data: { counts: { active_businesses: 1, suspended_businesses: 0, clients: 0, staff: 0 } } });
      }
      return adminJsonResponse({ data: { items: [], page: 1, per_page: 5, total: 0, total_pages: 0 } });
    });
    const user = userEvent.setup();
    renderAdminPage(<AdminOverviewPage />, authorizedFetch);

    expect(await screen.findByText("Could not load admin data.")).toBeInTheDocument();
    fail = false;
    await user.click(screen.getByRole("button", { name: "Retry" }));
    await waitFor(() => expect(screen.getByText("No businesses yet.")).toBeInTheDocument());
  });
});
