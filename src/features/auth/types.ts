export type Role = "super_admin" | "shop_admin" | "staff";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  businessId: string | null;
  businessName: string;
  /** Therapist profile id for staff logins; null for accounts without a schedule. */
  staffId: string | null;
}
