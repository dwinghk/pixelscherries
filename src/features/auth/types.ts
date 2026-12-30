export type Role = "super_admin" | "shop_admin" | "staff";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  businessId: string | null;
  businessName: string;
}
