import { describe, expect, it } from "vitest";
import { AuthApiError, type ApiFetch } from "@/features/auth/api";
import {
  AdminApiError,
  createAdminBusiness,
  deleteAdminBusiness,
  getAdminBusiness,
  getAdminOverview,
  listAdminAuditLogs,
  listAdminBusinesses,
  updateAdminBusiness,
} from "./api";

const businessID = "01a2cb1d-2da1-7e0d-b70f-61b25656a6aa";
const ownerID = "01a2cb1c-38c5-7c4c-93b5-4ccc3b1a93c8";
const business = {
  id: businessID,
  name: "Serenity Massage",
  slug: "serenity-massage",
  phone: "+85221234567",
  whatsapp: "+85291234567",
  plan: "starter",
  status: "active",
  owner_name: "May Wong",
  owner_email: "admin@serenity.hk",
  staff_count: 2,
  created_at: "2027-01-02T00:00:00Z",
  updated_at: "2027-01-02T00:00:00Z",
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function mockFetch(response: Response) {
  const calls: Array<{ path: string; init?: RequestInit }> = [];
  const apiFetch: ApiFetch = async (path, init) => {
    calls.push({ path, init });
    return response;
  };
  return { apiFetch, calls };
}

describe("admin API client", () => {
  it("loads overview counts and validates the envelope", async () => {
    const { apiFetch, calls } = mockFetch(
      jsonResponse({
        data: { counts: { active_businesses: 2, suspended_businesses: 1, clients: 5, staff: 3 } },
      })
    );

    await expect(getAdminOverview(apiFetch)).resolves.toEqual({
      activeBusinesses: 2,
      suspendedBusinesses: 1,
      clients: 5,
      staff: 3,
    });
    expect(calls).toEqual([{ path: "/admin/overview", init: undefined }]);
  });

  it("builds the business list query and parses pagination", async () => {
    const { apiFetch, calls } = mockFetch(
      jsonResponse({
        data: { items: [business], page: 2, per_page: 10, total: 11, total_pages: 2 },
      })
    );

    const result = await listAdminBusinesses(apiFetch, {
      query: "serenity",
      status: "active",
      page: 2,
      perPage: 10,
    });

    expect(result.items[0]).toMatchObject({
      id: businessID,
      ownerName: "May Wong",
      phone: "+85221234567",
      staffCount: 2,
    });
    expect(result.totalPages).toBe(2);
    expect(calls[0].path).toBe("/admin/businesses?q=serenity&status=active&page=2&per_page=10");
  });

  it("loads detail, creates, updates and deletes with declared fields only", async () => {
    const detail = {
      ...business,
      timezone: "Asia/Hong_Kong",
      currency: "HKD",
      owner: { id: ownerID, name: "May Wong", email: "admin@serenity.hk" },
      usage: { staff: 2, services: 5, clients: 12, users: 3 },
    };
    let mocked = mockFetch(jsonResponse({ data: detail }));
    await expect(getAdminBusiness(mocked.apiFetch, businessID)).resolves.toMatchObject({
      owner: { email: "admin@serenity.hk" },
      usage: { users: 3 },
    });

    const createInput = {
      name: "New Shop",
      slug: "new-shop",
      timezone: "Asia/Hong_Kong",
      currency: "HKD",
      plan: "starter",
      phone: "+85221234567",
      whatsapp: "+85291234567",
      ownerName: "Owner",
      ownerEmail: "owner@example.com",
      ownerPassword: "correct-horse-battery",
    };
    mocked = mockFetch(jsonResponse({ data: detail }, 201));
    await createAdminBusiness(mocked.apiFetch, createInput);
    expect(mocked.calls[0].path).toBe("/admin/businesses");
    expect(mocked.calls[0].init?.method).toBe("POST");
    expect(JSON.parse(String(mocked.calls[0].init?.body))).toEqual({
      name: "New Shop",
      slug: "new-shop",
      timezone: "Asia/Hong_Kong",
      currency: "HKD",
      plan: "starter",
      phone: "+85221234567",
      whatsapp: "+85291234567",
      owner_name: "Owner",
      owner_email: "owner@example.com",
      owner_password: "correct-horse-battery",
    });

    mocked = mockFetch(jsonResponse({ data: detail }));
    await updateAdminBusiness(mocked.apiFetch, businessID, {
      plan: "growth",
      phone: "+85222223333",
    });
    expect(mocked.calls[0].path).toBe(`/admin/businesses/${businessID}`);
    expect(mocked.calls[0].init?.method).toBe("PATCH");
    expect(JSON.parse(String(mocked.calls[0].init?.body))).toEqual({
      plan: "growth",
      phone: "+85222223333",
    });

    mocked = mockFetch(new Response(null, { status: 204 }));
    await deleteAdminBusiness(mocked.apiFetch, businessID, { confirmName: "Serenity Massage" });
    expect(mocked.calls[0].path).toBe(`/admin/businesses/${businessID}`);
    expect(mocked.calls[0].init?.method).toBe("DELETE");
    expect(JSON.parse(String(mocked.calls[0].init?.body))).toEqual({
      confirm_name: "Serenity Massage",
    });
  });

  it("builds the audit query and parses metadata rows", async () => {
    const { apiFetch, calls } = mockFetch(
      jsonResponse({
        data: {
          items: [
            {
              id: businessID,
              created_at: "2027-01-02T00:00:00Z",
              actor_name: "May Wong",
              actor_email: "admin@serenity.hk",
              action: "business.deleted",
              entity_type: "business",
              entity_id: businessID,
              business_id: null,
              business_name: null,
              metadata: { business_name: "Serenity Massage" },
              ip: "127.0.0.1",
            },
          ],
          page: 1,
          per_page: 20,
          total: 1,
          total_pages: 1,
        },
      })
    );

    const result = await listAdminAuditLogs(apiFetch, {
      actor: "May",
      action: "business.deleted",
      businessId: businessID,
      from: "2027-01-01T16:00:00Z",
      to: "2027-01-02T15:59:59Z",
      page: 1,
      perPage: 20,
    });

    expect(result.items[0]).toMatchObject({
      action: "business.deleted",
      businessName: null,
      metadata: { business_name: "Serenity Massage" },
    });
    expect(calls[0].path).toBe(
      `/admin/audit-logs?actor=May&action=business.deleted&business_id=${businessID}&from=2027-01-01T16%3A00%3A00Z&to=2027-01-02T15%3A59%3A59Z&page=1&per_page=20`
    );
  });

  it("maps API, validation, network and malformed payload failures", async () => {
    const conflict = mockFetch(
      jsonResponse({ error: { code: "conflict", message: "taken", request_id: "r" } }, 409)
    );
    await expect(
      createAdminBusiness(conflict.apiFetch, {
        name: "Shop", slug: "shop", timezone: "Asia/Hong_Kong", currency: "HKD",
        plan: "starter", phone: "+85221234567", whatsapp: "+85291234567",
        ownerName: "Owner", ownerEmail: "owner@example.com", ownerPassword: "correct-horse-battery",
      })
    ).rejects.toMatchObject({ code: "conflict", status: 409 });

    const validation = mockFetch(
      jsonResponse({ error: { code: "validation_error", message: "bad", request_id: "r" } }, 400)
    );
    await expect(getAdminBusiness(validation.apiFetch, businessID)).rejects.toMatchObject({
      code: "validation_error",
    });

    const badPayload = mockFetch(jsonResponse({ data: { counts: {} } }));
    await expect(getAdminOverview(badPayload.apiFetch)).rejects.toBeInstanceOf(AdminApiError);

    const network: ApiFetch = async () => {
      throw new TypeError("offline");
    };
    await expect(getAdminOverview(network)).rejects.toMatchObject({ code: "network_error" });

    const authUnauthorized: ApiFetch = async () => {
      throw new AuthApiError("unauthorized");
    };
    await expect(getAdminOverview(authUnauthorized)).rejects.toMatchObject({ code: "unauthorized" });
  });
});
