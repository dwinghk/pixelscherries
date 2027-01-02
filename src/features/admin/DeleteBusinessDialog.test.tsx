import { beforeAll, describe, expect, it, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { initI18n } from "@/i18n";
import { adminJsonResponse, createAdminFetch } from "@/test/admin-fixtures";
import { renderAdminPage } from "@/test/admin-page-helpers";
import { DeleteBusinessDialog } from "./DeleteBusinessDialog";

beforeAll(async () => {
  await initI18n("en");
});

describe("DeleteBusinessDialog", () => {
  it("requires the exact typed name, sends the DELETE body and closes", async () => {
    const calls: Array<{ path: string; method?: string; body: string }> = [];
    const onDeleted = vi.fn();
    const onOpenChange = vi.fn();
    const user = userEvent.setup();
    renderAdminPage(
      <DeleteBusinessDialog
        open
        onOpenChange={onOpenChange}
        businessId="biz-1"
        businessName="Serenity Massage"
        onDeleted={onDeleted}
      />,
      createAdminFetch((path, init) => {
        if (init?.method === "DELETE") {
          calls.push({ path, method: init.method, body: String(init.body) });
          return new Response(null, { status: 204 });
        }
        return adminJsonResponse({}, 500);
      })
    );

    const confirm = screen.getByRole("button", { name: "Permanently delete" });
    expect(confirm).toBeDisabled();
    await user.type(screen.getByLabelText("Business name"), "Wrong name");
    expect(confirm).toBeDisabled();
    await user.clear(screen.getByLabelText("Business name"));
    await user.type(screen.getByLabelText("Business name"), "Serenity Massage");
    expect(confirm).toBeEnabled();
    await user.click(confirm);

    await waitFor(() => expect(onDeleted).toHaveBeenCalledTimes(1));
    expect(calls).toEqual([
      {
        path: "/admin/businesses/biz-1",
        method: "DELETE",
        body: JSON.stringify({ confirm_name: "Serenity Massage" }),
      },
    ]);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("cancel is side-effect free and server errors stay visible", async () => {
    let deletes = 0;
    const user = userEvent.setup();
    renderAdminPage(
      <DeleteBusinessDialog
        open
        onOpenChange={vi.fn()}
        businessId="biz-1"
        businessName="Serenity Massage"
        onDeleted={vi.fn()}
      />,
      createAdminFetch(() => {
        deletes += 1;
        return adminJsonResponse({ error: { code: "forbidden", message: "x", request_id: "r" } }, 500);
      })
    );

    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(deletes).toBe(0);
    await user.type(screen.getByLabelText("Business name"), "Serenity Massage");
    await user.click(screen.getByRole("button", { name: "Permanently delete" }));
    expect(await screen.findByText("Could not delete the business.")).toBeInTheDocument();
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
