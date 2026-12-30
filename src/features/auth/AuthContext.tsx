import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { storage } from "@/lib/storage";
import { findDemoUser } from "./mock-users";
import type { Role, User } from "./types";

export const AUTH_SESSION_KEY = "auth-session-v1";

export type LoginResult =
  | { ok: true; user: User }
  | { ok: false; error: "invalid_credentials" };

interface AuthContextValue {
  user: User | null;
  login: (email: string, password: string) => Promise<LoginResult>;
  logout: () => void;
}

const ROLES: Role[] = ["super_admin", "shop_admin", "staff"];

export function isUser(value: unknown): value is User {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<User>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.name === "string" &&
    typeof candidate.email === "string" &&
    typeof candidate.businessName === "string" &&
    (candidate.businessId === null || typeof candidate.businessId === "string") &&
    (candidate.staffId === null || typeof candidate.staffId === "string") &&
    typeof candidate.role === "string" &&
    ROLES.includes(candidate.role as Role)
  );
}

function readSession(): User | null {
  const stored = storage.get<unknown>(AUTH_SESSION_KEY);
  return isUser(stored) ? stored : null;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  children,
  initialUser,
}: {
  children: ReactNode;
  /** Test / story seam; production reads the persisted session. */
  initialUser?: User | null;
}) {
  const [user, setUser] = useState<User | null>(() =>
    initialUser !== undefined ? initialUser : readSession()
  );

  const login = useCallback(async (email: string, password: string): Promise<LoginResult> => {
    const found = findDemoUser(email, password);
    if (!found) return { ok: false, error: "invalid_credentials" };
    storage.set(AUTH_SESSION_KEY, found);
    setUser(found);
    return { ok: true, user: found };
  }, []);

  const logout = useCallback(() => {
    storage.remove(AUTH_SESSION_KEY);
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
