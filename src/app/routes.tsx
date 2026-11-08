import { lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./AppLayout";

const AnalyticsPage = lazy(() => import("@/features/dashboards/analytics/AnalyticsPage"));
const ProjectsPage = lazy(() => import("@/features/dashboards/projects/ProjectsPage"));
const SalesPage = lazy(() => import("@/features/dashboards/sales/SalesPage"));
const CrmPage = lazy(() => import("@/features/crm/CrmPage"));
const ChatPage = lazy(() => import("@/features/chat/ChatPage"));
const KanbanPage = lazy(() => import("@/features/kanban/KanbanPage"));
const EditProfilePage = lazy(() => import("@/features/profile/EditProfilePage"));
const AboutPage = lazy(() => import("@/features/about/AboutPage"));
const CalendarPage = lazy(() => import("@/features/calendar/CalendarPage"));
const ShowcasePage = lazy(() => import("@/features/showcase/ShowcasePage"));
const ShowcaseComponentPage = lazy(() => import("@/features/showcase/ShowcaseComponentPage"));
const FormLayoutsPage = lazy(() => import("@/features/showcase/FormLayoutsPage"));
const CardsPage = lazy(() => import("@/features/showcase/CardsPage"));
const AvatarsPage = lazy(() => import("@/features/showcase/AvatarsPage"));
const DropdownsPage = lazy(() => import("@/features/showcase/DropdownsPage"));
const ImagesPage = lazy(() => import("@/features/showcase/ImagesPage"));
const PaginationPage = lazy(() => import("@/features/showcase/PaginationPage"));
const SpinnersPage = lazy(() => import("@/features/showcase/SpinnersPage"));
const ProgressPage = lazy(() => import("@/features/showcase/ProgressPage"));
const CheckboxRadioPage = lazy(() => import("@/features/showcase/CheckboxRadioPage"));
const AlertsPage = lazy(() => import("@/features/showcase/AlertsPage"));
const DatePickerPage = lazy(() => import("@/features/showcase/DatePickerPage"));
const TextEditorPage = lazy(() => import("@/features/showcase/TextEditorPage"));
const BasicTablesPage = lazy(() => import("@/features/showcase/BasicTablesPage"));
const DataTablesPage = lazy(() => import("@/features/showcase/DataTablesPage"));
const LoginPage = lazy(() => import("@/features/auth/LoginPage"));
const ComingSoonPage = lazy(() => import("@/features/auth/ComingSoonPage"));
const ErrorPage = lazy(() => import("@/features/errors/ErrorPage"));

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboards/analytics" replace />} />

      {/* App shell */}
      <Route path="/" element={<AppLayout />}>
        <Route path="dashboards/analytics" element={<AnalyticsPage />} />
        <Route path="dashboards/projects" element={<ProjectsPage />} />
        <Route path="dashboards/sales" element={<SalesPage />} />
        <Route path="apps/crm" element={<CrmPage />} />
        <Route path="apps/chat" element={<ChatPage />} />
        <Route path="apps/kanban" element={<KanbanPage />} />
        <Route path="apps/edit-profile" element={<EditProfilePage />} />
        <Route path="apps/about" element={<AboutPage />} />
        <Route path="apps/calendar" element={<CalendarPage />} />
        <Route path="ui/components" element={<ShowcasePage />} />
        <Route path="ui/components/form-layouts" element={<FormLayoutsPage />} />
        <Route path="ui/components/cards" element={<CardsPage />} />
        <Route path="ui/components/avatar" element={<AvatarsPage />} />
        <Route path="ui/components/dropdown-menu" element={<DropdownsPage />} />
        <Route path="ui/components/images" element={<ImagesPage />} />
        <Route path="ui/components/pagination" element={<PaginationPage />} />
        <Route path="ui/components/spinner" element={<SpinnersPage />} />
        <Route path="ui/components/basic-tables" element={<BasicTablesPage />} />
        <Route path="ui/components/progress" element={<ProgressPage />} />
        <Route path="ui/components/checkbox-radio" element={<CheckboxRadioPage />} />
        <Route path="ui/components/alerts" element={<AlertsPage />} />
        <Route path="ui/components/date-picker" element={<DatePickerPage />} />
        <Route path="ui/components/issues" element={<KanbanPage />} />
        <Route path="ui/components/text-editor" element={<TextEditorPage />} />
        <Route path="ui/components/data-table" element={<DataTablesPage />} />
        <Route path="ui/components/:id" element={<ShowcaseComponentPage />} />
      </Route>

      {/* Auth & errors — no shell */}
      <Route path="auth/login" element={<LoginPage />} />
      <Route path="auth/coming-soon" element={<ComingSoonPage />} />
      <Route path="*" element={<ErrorPage code={404} />} />
      <Route path="errors/:code" element={<ErrorPage />} />
    </Routes>
  );
}
