import { beforeAll, describe, expect, it } from "vitest";
import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { initI18n } from "@/i18n";
import { adminJsonResponse, createAdminFetch } from "@/test/admin-fixtures";
import { renderAdminPage } from "@/test/admin-page-helpers";
import AdminAuditPage, { hongKongDayEnd, hongKongDayStart } from "./AdminAuditPage";

beforeAll(async () => {
  await initI18n("en");
});

const items = [
  {
    id: "a-1",
    created_at: "2027-01-02T01:00:00Z",
    actor_name: "Kelvin Ho",
    actor_email: "super@platform.hk",
    action: "business.deleted",
    entity_type: "business",
    entity_id: "biz-deleted",
    business_id: null,
    business_name: null,
    metadata: { business_name: "Old Shop", sample: "<script>alert(1)</script>" },
    ip: "127.0.0.1",
  },
  {
    id: "a-2",
    created_at: "2027-01-02T00:00:00Z",
    actor_name: null,
    actor_email: null,
    action: "business.plan_changed",
    entity_type: "business",
    entity_id: "biz-1",
    business_id: "biz-1",
    business_name: "Serenity Massage",
    metadata: { from: "starter", to: "growth" },
    ip: "",
  },
];

function responseFor(total = items.length) {
  return adminJsonResponse({
    data: {
      items,
      page: 1,
      per_page: 20,
      total,
      total_pages: Math.ceil(total / 20),
    },
  });
}

describe("AdminAuditPage", () => {
  it("renders audit rows, deleted-business fallback and text-only metadata", async () => {
    const user = userEvent.setup();
    renderAdminPage(<AdminAuditPage />, createAdminFetch(() => responseFor()));

    const table = await screen.findByRole("table");
    expect(within(table).getByText("Business deleted")).toBeInTheDocument();
    expect(within(table).getByText("Plan changed")).toBeInTheDocument();
    expect(screen.getByText("Old Shop")).toBeInTheDocument();
    expect(screen.getByText("Unknown actor")).toBeInTheDocument();
    expect(screen.getByText("Serenity Massage")).toBeInTheDocument();

    const buttons = screen.getAllByRole("button", { name: "View details" });
    await user.click(buttons[0]);
    const dialog = await screen.findByRole("dialog");
    expect(dialog.textContent).toContain("<script>alert(1)</script>");
    expect(dialog.querySelector("script")).toBeNull();
  });

  it("applies actor/action/Hong Kong date filters and validates the date range", async () => {
    const calls: string[] = [];
    renderAdminPage(
      <AdminAuditPage />,
      createAdminFetch((path) => {
        calls.push(path);
        return responseFor(25);
      })
    );
    await waitFor(() => expect(calls).toContain("/admin/audit-logs?page=1&per_page=20"));

    fireEvent.change(screen.getByLabelText("Actor"), { target: { value: "May" } });
    fireEvent.change(screen.getByLabelText("Action"), { target: { value: "business.deleted" } });
    fireEvent.change(screen.getByLabelText("From"), { target: { value: "2027-01-02" } });
    fireEvent.change(screen.getByLabelText("To"), { target: { value: "2027-01-03" } });
    await userEvent.click(screen.getByRole("button", { name: "Apply filters" }));

    await waitFor(() =>
      expect(calls).toContain(
        "/admin/audit-logs?actor=May&action=business.deleted&from=2027-01-01T16%3A00%3A00.000Z&to=2027-01-03T15%3A59%3A59.999Z&page=1&per_page=20"
      )
    );
    fireEvent.change(screen.getByLabelText("From"), { target: { value: "2027-01-03" } });
    fireEvent.change(screen.getByLabelText("To"), { target: { value: "2027-01-02" } });
    await userEvent.click(screen.getByRole("button", { name: "Apply filters" }));
    expect(await screen.findByText("From must not be after To.")).toBeInTheDocument();

    const pageTwo = screen.getByRole("button", { name: "2" });
    await userEvent.click(pageTwo);
    await waitFor(() => expect(calls.some((path) => path.includes("page=2"))).toBe(true));
  });

  it("uses whole-day Hong Kong boundaries", () => {
    expect(hongKongDayStart("2027-01-02")).toBe("2027-01-01T16:00:00.000Z");
    expect(hongKongDayEnd("2027-01-02")).toBe("2027-01-02T15:59:59.999Z");
  });
});
