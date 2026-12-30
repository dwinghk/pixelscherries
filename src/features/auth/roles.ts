import type { Role } from "./types";

export function homeForRole(role: Role): string {
  return role === "super_admin" ? "/admin" : "/today";
}

export const SHOP_ROLES: Role[] = ["shop_admin", "staff"];
