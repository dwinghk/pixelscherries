import { z } from "zod";
import { AuthApiError, type ApiFetch } from "@/features/auth/api";
import type {
  AdminAuditFilters,
  AdminAuditList,
  AdminBusinessDetail,
  AdminBusinessFilters,
  AdminBusinessList,
  AdminErrorCode,
  AdminOverview,
  DeleteBusinessInput,
  NewBusinessInput,
  UpdateBusinessInput,
} from "./types";

export class AdminApiError extends Error {
  readonly code: AdminErrorCode;
  readonly status: number;

  constructor(code: AdminErrorCode, status: number) {
    super("Admin request failed");
    this.name = "AdminApiError";
    this.code = code;
    this.status = status;
  }
}

const errorEnvelopeSchema = z.object({
  error: z.object({ code: z.string(), message: z.string(), request_id: z.string() }),
});

const businessSchema = z
  .object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    phone: z.string().nullable(),
    whatsapp: z.string().nullable(),
    plan: z.string(),
    status: z.enum(["active", "suspended"]),
    owner_name: z.string().nullable(),
    owner_email: z.string().nullable(),
    staff_count: z.number().int(),
    created_at: z.string(),
    updated_at: z.string(),
  })
  .transform((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    phone: row.phone,
    whatsapp: row.whatsapp,
    plan: row.plan,
    status: row.status,
    ownerName: row.owner_name,
    ownerEmail: row.owner_email,
    staffCount: row.staff_count,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));

const overviewEnvelope = z.object({
  data: z.object({
    counts: z.object({
      active_businesses: z.number().int(),
      suspended_businesses: z.number().int(),
      clients: z.number().int(),
      staff: z.number().int(),
    }),
  }),
});

const businessListEnvelope = z.object({
  data: z.object({
    items: z.array(businessSchema),
    page: z.number().int(),
    per_page: z.number().int(),
    total: z.number().int(),
    total_pages: z.number().int(),
  }),
});

const businessDetailEnvelope = z.object({
  data: z.object({
    id: z.string(),
    name: z.string(),
    slug: z.string(),
    timezone: z.string(),
    currency: z.string(),
    plan: z.string(),
    status: z.enum(["active", "suspended"]),
    phone: z.string().nullable(),
    whatsapp: z.string().nullable(),
    created_at: z.string(),
    updated_at: z.string(),
    owner: z.object({ id: z.string(), name: z.string(), email: z.string() }).nullable(),
    usage: z.object({
      staff: z.number().int(),
      services: z.number().int(),
      clients: z.number().int(),
      users: z.number().int(),
    }),
  }),
});

const auditListEnvelope = z.object({
  data: z.object({
    items: z.array(
      z.object({
        id: z.string(),
        created_at: z.string(),
        actor_name: z.string().nullable(),
        actor_email: z.string().nullable(),
        action: z.string(),
        entity_type: z.string(),
        entity_id: z.string().nullable(),
        business_id: z.string().nullable(),
        business_name: z.string().nullable(),
        metadata: z.record(z.string(), z.unknown()),
        ip: z.string(),
      })
    ),
    page: z.number().int(),
    per_page: z.number().int(),
    total: z.number().int(),
    total_pages: z.number().int(),
  }),
});

function mapErrorCode(status: number, backendCode?: string): AdminErrorCode {
  switch (backendCode) {
    case "conflict":
    case "validation_error":
    case "not_found":
    case "forbidden":
    case "unauthorized":
      return backendCode;
    default:
      if (status === 400) return "validation_error";
      if (status === 401) return "unauthorized";
      if (status === 403) return "forbidden";
      if (status === 404) return "not_found";
      if (status === 409) return "conflict";
      return "server_error";
  }
}

async function request(apiFetch: ApiFetch, path: string, init?: RequestInit): Promise<Response> {
  try {
    return await apiFetch(path, init);
  } catch (error) {
    if (error instanceof AuthApiError && error.code === "unauthorized") {
      throw new AdminApiError("unauthorized", 0);
    }
    throw new AdminApiError("network_error", 0);
  }
}

async function failure(response: Response): Promise<AdminApiError> {
  let backendCode: string | undefined;
  try {
    const parsed = errorEnvelopeSchema.safeParse(await response.json());
    if (parsed.success) backendCode = parsed.data.error.code;
  } catch {
    // Fall back to HTTP status.
  }
  return new AdminApiError(mapErrorCode(response.status, backendCode), response.status);
}

async function json<T>(response: Response, schema: z.ZodType<T>): Promise<T> {
  try {
    const parsed = schema.safeParse(await response.json());
    if (!parsed.success) throw new AdminApiError("invalid_response", response.status);
    return parsed.data;
  } catch (error) {
    if (error instanceof AdminApiError) throw error;
    throw new AdminApiError("invalid_response", response.status);
  }
}

function queryString(parts: Array<[string, string | number | undefined]>): string {
  const params = new URLSearchParams();
  for (const [key, value] of parts) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }
  const query = params.toString();
  return query ? `?${query}` : "";
}

export async function getAdminOverview(apiFetch: ApiFetch): Promise<AdminOverview> {
  const response = await request(apiFetch, "/admin/overview");
  if (!response.ok) throw await failure(response);
  const parsed = await json(response, overviewEnvelope);
  return {
    activeBusinesses: parsed.data.counts.active_businesses,
    suspendedBusinesses: parsed.data.counts.suspended_businesses,
    clients: parsed.data.counts.clients,
    staff: parsed.data.counts.staff,
  };
}

export async function listAdminBusinesses(
  apiFetch: ApiFetch,
  filters: AdminBusinessFilters = {}
): Promise<AdminBusinessList> {
  const suffix = queryString([
    ["q", filters.query],
    ["status", filters.status],
    ["page", filters.page],
    ["per_page", filters.perPage],
  ]);
  const response = await request(apiFetch, `/admin/businesses${suffix}`);
  if (!response.ok) throw await failure(response);
  const parsed = await json(response, businessListEnvelope);
  return {
    items: parsed.data.items,
    page: parsed.data.page,
    perPage: parsed.data.per_page,
    total: parsed.data.total,
    totalPages: parsed.data.total_pages,
  };
}

function parseDetail(response: Response, envelope: typeof businessDetailEnvelope) {
  return json(response, envelope).then((parsed) => {
    const row = parsed.data;
    return {
      id: row.id,
      name: row.name,
      slug: row.slug,
      timezone: row.timezone,
      currency: row.currency,
      plan: row.plan,
      status: row.status,
      phone: row.phone,
      whatsapp: row.whatsapp,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      owner: row.owner,
      usage: {
        staff: row.usage.staff,
        services: row.usage.services,
        clients: row.usage.clients,
        users: row.usage.users,
      },
    } satisfies AdminBusinessDetail;
  });
}

export async function getAdminBusiness(apiFetch: ApiFetch, id: string): Promise<AdminBusinessDetail> {
  const response = await request(apiFetch, `/admin/businesses/${encodeURIComponent(id)}`);
  if (!response.ok) throw await failure(response);
  return parseDetail(response, businessDetailEnvelope);
}

export async function createAdminBusiness(
  apiFetch: ApiFetch,
  input: NewBusinessInput
): Promise<AdminBusinessDetail> {
  const response = await request(apiFetch, "/admin/businesses", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: input.name,
      slug: input.slug,
      timezone: input.timezone,
      currency: input.currency,
      plan: input.plan,
      phone: input.phone,
      whatsapp: input.whatsapp,
      owner_name: input.ownerName,
      owner_email: input.ownerEmail,
      owner_password: input.ownerPassword,
    }),
  });
  if (!response.ok) throw await failure(response);
  return parseDetail(response, businessDetailEnvelope);
}

export async function updateAdminBusiness(
  apiFetch: ApiFetch,
  id: string,
  input: UpdateBusinessInput
): Promise<AdminBusinessDetail> {
  const body: Record<string, string> = {};
  if (input.plan !== undefined) body.plan = input.plan;
  if (input.status !== undefined) body.status = input.status;
  if (input.phone !== undefined) body.phone = input.phone;
  if (input.whatsapp !== undefined) body.whatsapp = input.whatsapp;
  const response = await request(apiFetch, `/admin/businesses/${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!response.ok) throw await failure(response);
  return parseDetail(response, businessDetailEnvelope);
}

export async function deleteAdminBusiness(
  apiFetch: ApiFetch,
  id: string,
  input: DeleteBusinessInput
): Promise<void> {
  const response = await request(apiFetch, `/admin/businesses/${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ confirm_name: input.confirmName }),
  });
  if (!response.ok) throw await failure(response);
}

export async function listAdminAuditLogs(
  apiFetch: ApiFetch,
  filters: AdminAuditFilters = {}
): Promise<AdminAuditList> {
  const suffix = queryString([
    ["actor", filters.actor],
    ["action", filters.action],
    ["business_id", filters.businessId],
    ["from", filters.from],
    ["to", filters.to],
    ["page", filters.page],
    ["per_page", filters.perPage],
  ]);
  const response = await request(apiFetch, `/admin/audit-logs${suffix}`);
  if (!response.ok) throw await failure(response);
  const parsed = await json(response, auditListEnvelope);
  return {
    items: parsed.data.items.map((row) => ({
      id: row.id,
      createdAt: row.created_at,
      actorName: row.actor_name,
      actorEmail: row.actor_email,
      action: row.action,
      entityType: row.entity_type,
      entityId: row.entity_id,
      businessId: row.business_id,
      businessName: row.business_name,
      metadata: row.metadata,
      ip: row.ip,
    })),
    page: parsed.data.page,
    perPage: parsed.data.per_page,
    total: parsed.data.total,
    totalPages: parsed.data.total_pages,
  };
}
