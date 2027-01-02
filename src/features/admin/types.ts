export type AdminErrorCode =
  | "conflict"
  | "validation_error"
  | "not_found"
  | "forbidden"
  | "unauthorized"
  | "network_error"
  | "invalid_response"
  | "server_error";

export interface AdminOverview {
  activeBusinesses: number;
  suspendedBusinesses: number;
  clients: number;
  staff: number;
}

export type BusinessStatus = "active" | "suspended";

export interface AdminBusinessSummary {
  id: string;
  name: string;
  slug: string;
  phone: string | null;
  whatsapp: string | null;
  plan: string;
  status: BusinessStatus;
  ownerName: string | null;
  ownerEmail: string | null;
  staffCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface AdminBusinessList {
  items: AdminBusinessSummary[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

export interface AdminBusinessOwner {
  id: string;
  name: string;
  email: string;
}

export interface AdminBusinessDetail {
  id: string;
  name: string;
  slug: string;
  timezone: string;
  currency: string;
  plan: string;
  status: BusinessStatus;
  phone: string | null;
  whatsapp: string | null;
  createdAt: string;
  updatedAt: string;
  owner: AdminBusinessOwner | null;
  usage: {
    staff: number;
    services: number;
    clients: number;
    users: number;
  };
}

export interface AdminAuditEntry {
  id: string;
  createdAt: string;
  actorName: string | null;
  actorEmail: string | null;
  action: string;
  entityType: string;
  entityId: string | null;
  businessId: string | null;
  businessName: string | null;
  metadata: Record<string, unknown>;
  ip: string;
}

export interface AdminAuditList {
  items: AdminAuditEntry[];
  page: number;
  perPage: number;
  total: number;
  totalPages: number;
}

export interface AdminBusinessFilters {
  query?: string;
  status?: BusinessStatus | "";
  page?: number;
  perPage?: number;
}

export interface AdminAuditFilters {
  actor?: string;
  action?: string;
  businessId?: string;
  from?: string;
  to?: string;
  page?: number;
  perPage?: number;
}

export interface NewBusinessInput {
  name: string;
  slug: string;
  timezone: string;
  currency: string;
  plan: string;
  phone: string;
  whatsapp: string;
  ownerName: string;
  ownerEmail: string;
  ownerPassword: string;
}

export interface UpdateBusinessInput {
  plan?: string;
  status?: BusinessStatus;
  phone?: string;
  whatsapp?: string;
}

export interface DeleteBusinessInput {
  confirmName: string;
}
