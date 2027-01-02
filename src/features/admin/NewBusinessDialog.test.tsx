import { useState } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { initI18n } from "@/i18n";
import { adminJsonResponse, createAdminFetch } from "@/test/admin-fixtures";
import { renderAdminPage } from "@/test/admin-page-helpers";
import { NewBusinessDialog } from "./NewBusinessDialog";

beforeAll(async () => {
  await initI18n("en");
});

const created = {
  id: "biz-new",
  name: "Acme Spa",
  slug: "acme-spa",
  timezone: "Asia/Hong_Kong",
  currency: "HKD",
  plan: "starter",
  status: "active",
  phone: "+85221234567",
  whatsapp: "+85291234567",
  created_at: "2027-01-02T00:00:00Z",
  updated_at: "2027-01-02T00:00:00Z",
  owner: { id: "owner-1", name: "Owner", email: "owner@example.com" },
  usage: { staff: 0, services: 0, clients: 0, users: 1 },
};

async function fillBusinessStep(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("Business name"), "Acme Spa");
  await user.type(screen.getByLabelText("Phone"), "+85221234567");
  await user.type(screen.getByLabelText("WhatsApp"), "+85291234567");
  await user.click(screen.getByRole("button", { name: "Next" }));
}

describe("NewBusinessDialog", () => {
  it("suggests a slug from the name but preserves a manual slug", async () => {
    const user = userEvent.setup();
    renderAdminPage(
      <NewBusinessDialog open onOpenChange={vi.fn()} onCreated={vi.fn()} />,
      createAdminFetch(() => adminJsonResponse({ data: created }))
    );

    await user.type(screen.getByLabelText("Business name"), "Acme Spa");
    expect(screen.getByLabelText("Slug")).toHaveValue("acme-spa");
    await user.clear(screen.getByLabelText("Slug"));
    await user.type(screen.getByLabelText("Slug"), "custom-shop");
    await user.type(screen.getByLabelText("Business name"), " Two");
    expect(screen.getByLabelText("Slug")).toHaveValue("custom-shop");
  });

  it("creates the company and first owner through the two-step form", async () => {
    const calls: RequestInit[] = [];
    const paths: string[] = [];
    const onCreated = vi.fn();
    const onOpenChange = vi.fn();
    const user = userEvent.setup();
    renderAdminPage(
      <NewBusinessDialog open onOpenChange={onOpenChange} onCreated={onCreated} />,
      createAdminFetch((path, init) => {
        paths.push(path);
        if (init) calls.push(init);
        return adminJsonResponse({ data: created }, 201);
      })
    );

    await fillBusinessStep(user);
    expect(screen.getByText("Owner")).toBeInTheDocument();
    await user.type(screen.getByLabelText("Owner name"), "Owner");
    await user.type(screen.getByLabelText("Owner email"), "owner@example.com");
    await user.type(screen.getByLabelText("Temporary password"), "correct-horse-battery");
    await user.click(screen.getByRole("button", { name: "Create business" }));

    await waitFor(() => expect(onCreated).toHaveBeenCalledWith(expect.objectContaining({ id: "biz-new" })));
    expect(paths).toEqual(["/admin/businesses"]);
    expect(calls[0].method).toBe("POST");
    expect(JSON.parse(String(calls[0].body))).toEqual({
      name: "Acme Spa",
      slug: "acme-spa",
      timezone: "Asia/Hong_Kong",
      currency: "HKD",
      plan: "starter",
      phone: "+85221234567",
      whatsapp: "+85291234567",
      owner_name: "Owner",
      owner_email: "owner@example.com",
      owner_password: "correct-horse-battery",
    });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("rejects a short password before calling the API", async () => {
    let calls = 0;
    const user = userEvent.setup();
    renderAdminPage(
      <NewBusinessDialog open onOpenChange={vi.fn()} onCreated={vi.fn()} />,
      createAdminFetch(() => {
        calls += 1;
        return adminJsonResponse({ data: created }, 201);
      })
    );

    await fillBusinessStep(user);
    await user.type(screen.getByLabelText("Owner name"), "Owner");
    await user.type(screen.getByLabelText("Owner email"), "owner@example.com");
    await user.type(screen.getByLabelText("Temporary password"), "short");
    await user.click(screen.getByRole("button", { name: "Create business" }));

    expect(await screen.findByText("Use at least 12 characters.")).toBeInTheDocument();
    expect(calls).toBe(0);
  });

  it("clears the temporary password when canceled and reopened", async () => {
    let calls = 0;
    const user = userEvent.setup();
    function Harness() {
      const [open, setOpen] = useState(true);
      return (
        <>
          <NewBusinessDialog open={open} onOpenChange={setOpen} onCreated={vi.fn()} />
          <button type="button" onClick={() => setOpen(true)}>Reopen</button>
        </>
      );
    }
    renderAdminPage(
      <Harness />,
      createAdminFetch(() => {
        calls += 1;
        return adminJsonResponse({ data: created }, 201);
      })
    );

    await fillBusinessStep(user);
    await user.type(screen.getByLabelText("Owner name"), "Owner");
    await user.type(screen.getByLabelText("Owner email"), "owner@example.com");
    await user.type(screen.getByLabelText("Temporary password"), "correct-horse-battery");
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    await user.click(screen.getByRole("button", { name: "Reopen" }));
    await screen.findByRole("dialog");

    await fillBusinessStep(user);
    expect(screen.getByLabelText("Temporary password")).toHaveValue("");
    expect(calls).toBe(0);
  });
});
