import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ProductLayout } from "@/components/layout/ProductLayout";
import { PlaceholderPage } from "@/features/shell/PlaceholderPage";
import { HomeRedirect, RequireAuth, RequireRole } from "./RouteGuards";
import { NotFoundPage } from "./NotFoundPage";
import { LOGIN_PORTALS } from "@/features/auth/roles";

const LoginPage = lazy(() => import("@/features/auth/LoginPage"));
const TodayPage = lazy(() => import("@/features/today/TodayPage"));
const InboxPage = lazy(() => import("@/features/inbox/InboxPage"));
const AdminOverviewPage = lazy(() => import("@/features/admin/AdminOverviewPage"));
const AdminBusinessesPage = lazy(() => import("@/features/admin/AdminBusinessesPage"));
const AdminBusinessDetailPage = lazy(() => import("@/features/admin/AdminBusinessDetailPage"));
const AdminAuditPage = lazy(() => import("@/features/admin/AdminAuditPage"));

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login/crew" element={<Navigate to="/login" replace />} />
      {LOGIN_PORTALS.map((portal) => (
        <Route key={portal.role} path={portal.path} element={<LoginPage portal={portal.role} />} />
      ))}

      {/* Shop workspace */}
      <Route element={<RequireAuth roles={["shop_admin", "staff"]} />}>
        <Route element={<ProductLayout />}>
          <Route path="/today" element={<TodayPage />} />
          <Route path="/inbox" element={<InboxPage />} />
          <Route path="/inbox/:conversationId" element={<InboxPage />} />
          <Route path="/calendar" element={<PlaceholderPage titleKey="nav.calendar" />} />
          <Route path="/clients" element={<PlaceholderPage titleKey="nav.clients" />} />
          <Route element={<RequireRole roles={["shop_admin"]} />}>
            <Route path="/services" element={<PlaceholderPage titleKey="nav.services" />} />
            <Route path="/staff" element={<PlaceholderPage titleKey="nav.staff" />} />
            <Route path="/templates" element={<PlaceholderPage titleKey="nav.templates" />} />
            <Route path="/settings" element={<PlaceholderPage titleKey="nav.settings" />} />
          </Route>
        </Route>
      </Route>

      {/* Platform admin */}
      <Route element={<RequireAuth roles={["super_admin"]} />}>
        <Route element={<ProductLayout />}>
          <Route path="/admin" element={<AdminOverviewPage />} />
          <Route path="/admin/businesses" element={<AdminBusinessesPage />} />
          <Route path="/admin/businesses/:businessId" element={<AdminBusinessDetailPage />} />
          <Route path="/admin/audit" element={<AdminAuditPage />} />
        </Route>
      </Route>

      <Route path="/" element={<HomeRedirect />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
