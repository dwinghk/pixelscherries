import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  AuthApiError,
  createHttpAuthClient,
  type ApiFetch,
  type AuthClient,
  type AuthErrorCode,
} from "./api";
import type { Role, User } from "./types";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export type LoginResult =
  | { ok: true; user: User }
  | { ok: false; error: AuthErrorCode };

interface AuthContextValue {
  user: User | null;
  status: AuthStatus;
  login: (email: string, password: string, requiredRole?: Role) => Promise<LoginResult>;
  logout: () => Promise<boolean>;
  apiFetch: ApiFetch;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  children,
  client,
  initialUser,
}: {
  children: ReactNode;
  client?: AuthClient;
  /** Test / story seam; production restores from the HttpOnly refresh cookie. */
  initialUser?: User | null;
}) {
  const [authClient] = useState<AuthClient>(() => client ?? createHttpAuthClient());
  const [user, setUser] = useState<User | null>(initialUser ?? null);
  const [status, setStatus] = useState<AuthStatus>(() => {
    if (initialUser === undefined) return "loading";
    return initialUser === null ? "unauthenticated" : "authenticated";
  });
  const restoreStarted = useRef(false);

  useEffect(() => {
    if (initialUser !== undefined || restoreStarted.current) return;
    restoreStarted.current = true;
    authClient
      .restore()
      .then((restored) => {
        setUser(restored);
        setStatus(restored ? "authenticated" : "unauthenticated");
      })
      .catch(() => {
        setUser(null);
        setStatus("unauthenticated");
      });
  }, [authClient, initialUser]);

  const login = useCallback(
    async (email: string, password: string, requiredRole?: Role): Promise<LoginResult> => {
      try {
        const nextUser = await authClient.login(email, password, requiredRole);
        setUser(nextUser);
        setStatus("authenticated");
        return { ok: true, user: nextUser };
      } catch (error) {
        return {
          ok: false,
          error: error instanceof AuthApiError ? error.code : "server_error",
        };
      }
    },
    [authClient]
  );

  const logout = useCallback(async (): Promise<boolean> => {
    try {
      await authClient.logout();
    } catch {
      return false;
    }
    setUser(null);
    setStatus("unauthenticated");
    return true;
  }, [authClient]);

  const apiFetch = useCallback<ApiFetch>(
    async (path, init) => {
      try {
        return await authClient.authorizedFetch(path, init);
      } catch (error) {
        if (error instanceof AuthApiError && error.code === "unauthorized") {
          setUser(null);
          setStatus("unauthenticated");
        }
        throw error;
      }
    },
    [authClient]
  );

  const value = useMemo(
    () => ({ user, status, login, logout, apiFetch }),
    [user, status, login, logout, apiFetch]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
