import { beforeAll, describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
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
