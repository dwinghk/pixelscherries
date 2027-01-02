import { beforeAll, describe, expect, it } from "vitest";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Route, Routes } from "react-router-dom";
import { initI18n } from "@/i18n";
import { adminJsonResponse, createAdminFetch } from "@/test/admin-fixtures";
import { renderAdminPage } from "@/test/admin-page-helpers";
import AdminBusinessDetailPage from "./AdminBusinessDetailPage";

beforeAll(async () => {
  await initI18n("en");
});

const detail = {
  id: "biz-1",
  name: "Serenity Massage",
  slug: "serenity-massage",
  timezone: "Asia/Hong_Kong",
  currency: "HKD",
  plan: "starter",
  status: "active",
  phone: "+85221234567",
  whatsapp: "+85291234567",
  created_at: "2027-01-01T00:00:00Z",
  updated_at: "2027-01-01T00:00:00Z",
  owner: { id: "usr-1", name: "May Wong", email: "admin@serenity.hk" },
  usage: { staff: 2, services: 5, clients: 12, users: 3 },
};

function route(path = "/admin/businesses/biz-1") {
  return renderAdminPage(
    <Routes>
      <Route path="/admin/businesses/:businessId" element={<AdminBusinessDetailPage />} />
      <Route path="/admin/businesses" element={<div>Businesses destination</div>} />
    </Routes>,
    createAdminFetch(() => adminJsonResponse({ data: detail })),
    path
  );
}

describe("AdminBusinessDetailPage", () => {
  it("renders the profile, contacts, owner and usage", async () => {
    route();
    expect(await screen.findByRole("heading", { name: "Serenity Massage" })).toBeInTheDocument();
    expect(screen.getByText("+85221234567")).toBeInTheDocument();
    expect(screen.getByText("+85291234567")).toBeInTheDocument();
    expect(screen.getByText("admin@serenity.hk")).toBeInTheDocument();
    expect(screen.getByText("May Wong")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("HKD")).toBeInTheDocument();
  });

  it("shows a not-found state and back link", async () => {
    renderAdminPage(
      <Routes>
        <Route path="/admin/businesses/:businessId" element={<AdminBusinessDetailPage />} />
        <Route path="/admin/businesses" element={<div>Businesses destination</div>} />
      </Routes>,
      createAdminFetch(() =>
        adminJsonResponse({ error: { code: "not_found", message: "x", request_id: "r" } }, 404)
      ),
      "/admin/businesses/missing"
    );
    expect(await screen.findByText("Business not found.")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Back to businesses" })).toBeInTheDocument();
  });
});

describe("AdminBusinessDetailPage edits", () => {
  it("updates contacts and plan through the API", async () => {
    let current = { ...detail };
    const calls: Array<{ path: string; method?: string; body: string }> = [];
    const authorizedFetch = createAdminFetch((path, init) => {
      if (init?.method === "PATCH") {
        const body = JSON.parse(String(init.body)) as Record<string, string>;
        calls.push({ path, method: init.method, body: String(init.body) });
        current = { ...current, ...body };
        return adminJsonResponse({ data: current });
      }
      return adminJsonResponse({ data: current });
    });
    const user = userEvent.setup();
    renderAdminPage(
      <Routes>
        <Route path="/admin/businesses/:businessId" element={<AdminBusinessDetailPage />} />
      </Routes>,
      authorizedFetch,
      "/admin/businesses/biz-1"
    );
    await screen.findByRole("heading", { name: "Serenity Massage" });

    await user.clear(screen.getByLabelText("Plan"));
    await user.type(screen.getByLabelText("Plan"), "growth");
    await user.click(screen.getByRole("button", { name: "Save plan" }));
    await waitFor(() => expect(calls).toContainEqual({
      path: "/admin/businesses/biz-1",
      method: "PATCH",
      body: JSON.stringify({ plan: "growth" }),
    }));
    expect(await screen.findByText("Plan updated.")).toBeInTheDocument();

    await user.clear(screen.getByLabelText("Phone"));
    await user.type(screen.getByLabelText("Phone"), "+85222223333");
    await user.clear(screen.getByLabelText("WhatsApp"));
    await user.type(screen.getByLabelText("WhatsApp"), "+85292223333");
    await user.click(screen.getByRole("button", { name: "Save contacts" }));
    await waitFor(() => expect(calls).toContainEqual({
      path: "/admin/businesses/biz-1",
      method: "PATCH",
      body: JSON.stringify({ phone: "+85222223333", whatsapp: "+85292223333" }),
    }));
    expect(await screen.findByText("Contacts updated.")).toBeInTheDocument();
  });

  it("confirms suspend and reactivate, and keeps cancel side-effect free", async () => {
    let current = { ...detail };
    const calls: string[] = [];
    const authorizedFetch = createAdminFetch((_path, init) => {
      if (init?.method === "PATCH") {
        const body = JSON.parse(String(init.body)) as { status?: string };
        calls.push(String(init.body));
        current = { ...current, status: body.status as typeof current.status };
        return adminJsonResponse({ data: current });
      }
      return adminJsonResponse({ data: current });
    });
    const user = userEvent.setup();
    renderAdminPage(
      <Routes>
        <Route path="/admin/businesses/:businessId" element={<AdminBusinessDetailPage />} />
      </Routes>,
      authorizedFetch,
      "/admin/businesses/biz-1"
    );
    await screen.findByRole("heading", { name: "Serenity Massage" });

    await user.click(screen.getByRole("button", { name: "Suspend business" }));
    let dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Cancel" }));
    expect(calls).toHaveLength(0);

    await user.click(screen.getByRole("button", { name: "Suspend business" }));
    dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Suspend" }));
    await waitFor(() => expect(calls).toEqual([JSON.stringify({ status: "suspended" })]));
    expect(await screen.findByRole("button", { name: "Reactivate business" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reactivate business" }));
    dialog = await screen.findByRole("dialog");
    await user.click(within(dialog).getByRole("button", { name: "Reactivate business" }));
    await waitFor(() => expect(calls).toHaveLength(2));
    expect(calls[1]).toBe(JSON.stringify({ status: "active" }));
  });
});

describe("AdminBusinessDetailPage delete", () => {
  it("deletes after typing the exact name and returns to the list", async () => {
    let deletes = 0;
    const authorizedFetch = createAdminFetch((_path, init) => {
      if (init?.method === "DELETE") {
        deletes += 1;
        return new Response(null, { status: 204 });
      }
      return adminJsonResponse({ data: detail });
    });
    const user = userEvent.setup();
    renderAdminPage(
      <Routes>
        <Route path="/admin/businesses/:businessId" element={<AdminBusinessDetailPage />} />
        <Route path="/admin/businesses" element={<div>Businesses destination</div>} />
      </Routes>,
      authorizedFetch,
      "/admin/businesses/biz-1"
    );
    await screen.findByRole("heading", { name: "Serenity Massage" });

    await user.click(screen.getByRole("button", { name: "Delete business" }));
    const dialog = await screen.findByRole("dialog");
    await user.type(within(dialog).getByLabelText("Business name"), "Serenity Massage");
    await user.click(within(dialog).getByRole("button", { name: "Permanently delete" }));

    expect(await screen.findByText("Businesses destination")).toBeInTheDocument();
    expect(deletes).toBe(1);
  });
});
