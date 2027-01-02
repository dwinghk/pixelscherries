import { AuthApiError, type AuthClient } from "@/features/auth/api";
import type { Role, User } from "@/features/auth/types";

export const TEST_PASSWORD = "password";

export const TEST_USERS: User[] = [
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
    businessName: null,
    staffId: null,
  },
];

export function testUserByRole(role: Role): User {
  const user = TEST_USERS.find((candidate) => candidate.role === role);
  if (!user) throw new Error(`no test user for role ${role}`);
  return user;
}

export function createFakeAuthClient(overrides: Partial<AuthClient> = {}): AuthClient {
  return {
    login: async (email, password, requiredRole) => {
      const normalized = email.trim().toLowerCase();
      const user = TEST_USERS.find((candidate) => candidate.email.toLowerCase() === normalized);
      if (!user || password !== TEST_PASSWORD) throw new AuthApiError("invalid_credentials");
      if (requiredRole && user.role !== requiredRole) throw new AuthApiError("wrong_login_role");
      return user;
    },
    restore: async () => null,
    logout: async () => {},
    me: async () => {
      throw new AuthApiError("unauthorized");
    },
    authorizedFetch: async () => {
      throw new AuthApiError("network_error");
    },
    ...overrides,
  };
}
