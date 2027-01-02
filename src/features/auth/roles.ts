import type { Role } from "./types";

export function homeForRole(role: Role): string {
  return role === "super_admin" ? "/admin" : "/today";
}

export const SHOP_ROLES: Role[] = ["shop_admin", "staff"];

export const LOGIN_PORTALS = [
  { role: "super_admin", path: "/login/super-hq" },
  { role: "shop_admin", path: "/login/office" },
  { role: "staff", path: "/login" },
] as const;
