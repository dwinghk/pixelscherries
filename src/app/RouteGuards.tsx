import { Navigate, Outlet } from "react-router-dom";
import { AuthLoadingScreen } from "@/features/auth/AuthLoadingScreen";
import { useAuth } from "@/features/auth/AuthContext";
import { homeForRole } from "@/features/auth/roles";
import type { Role } from "@/features/auth/types";

export function RequireAuth({ roles }: { roles: Role[] }) {
  const { user, status } = useAuth();
  if (status === "loading") return <AuthLoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to={homeForRole(user.role)} replace />;
  return <Outlet />;
}

/** Narrowing guard for routes nested inside an authenticated shell. */
export function RequireRole({ roles }: { roles: Role[] }) {
  const { user, status } = useAuth();
  if (status === "loading") return <AuthLoadingScreen />;
  if (!user) return <Navigate to="/login" replace />;
  if (!roles.includes(user.role)) return <Navigate to={homeForRole(user.role)} replace />;
  return <Outlet />;
}

export function HomeRedirect() {
  const { user, status } = useAuth();
  if (status === "loading") return <AuthLoadingScreen />;
  return <Navigate to={user ? homeForRole(user.role) : "/login"} replace />;
}
