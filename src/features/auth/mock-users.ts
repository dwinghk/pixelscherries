import type { User } from "./types";

/** Dev-only credential until the Go API is wired. */
export const DEMO_PASSWORD = "password";

export const DEMO_USERS: User[] = [
  {
    id: "usr_may",
    name: "May Wong",
    email: "admin@serenity.hk",
    role: "shop_admin",
    status: "active",
    businessId: "biz_serenity",
    businessName: "Serenity Massage",
    staffId: null,
  },
  {
    id: "usr_mei",
    name: "Mei Chan",
    email: "staff@serenity.hk",
    role: "staff",
    status: "active",
    businessId: "biz_serenity",
    businessName: "Serenity Massage",
    staffId: "staff_mei",
  },
  {
    id: "usr_kelvin",
    name: "Kelvin Ho",
    email: "super@platform.hk",
    role: "super_admin",
    status: "active",
    businessId: null,
    businessName: "BookingSys",
    staffId: null,
  },
];

export function findDemoUser(email: string, password: string): User | null {
  if (password !== DEMO_PASSWORD) return null;
  const normalized = email.trim().toLowerCase();
  return DEMO_USERS.find((user) => user.email.toLowerCase() === normalized) ?? null;
}

export function demoUserByRole(role: User["role"]): User | undefined {
  return DEMO_USERS.find((user) => user.role === role);
}
