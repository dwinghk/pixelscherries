import { NavLink } from "react-router-dom";
import { LayoutDashboard, TrendingUp, ClipboardList, Users, FolderKanban, MessageSquare, Mail, Component, Lock, ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/cn";

const main = [
  { to: "/dashboards/analytics", icon: LayoutDashboard, label: "nav.dashboards" },
  { to: "/dashboards/projects", icon: ClipboardList, label: "nav.projectsDashboard" },
  { to: "/dashboards/sales", icon: TrendingUp, label: "nav.sales" },
];
const apps = [
  { to: "/apps/crm", icon: Users, label: "nav.crm" },
  { to: "/apps/projects", icon: FolderKanban, label: "nav.projects" },
  { to: "/apps/chat", icon: MessageSquare, label: "nav.chat" },
  { to: "/apps/email-templates", icon: Mail, label: "nav.email" },
];
const extras = [
  { to: "/ui/components", icon: Component, label: "nav.ui" },
  { to: "/auth/login", icon: Lock, label: "nav.auth" },
  { to: "/errors/404", icon: ShieldAlert, label: "nav.errors" },
];

function NavItem({ to, icon: Icon, label }: { to: string; icon: typeof Users; label: string }) {
  const { t } = useTranslation();
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sm-300 transition-colors hover:bg-sm-800/70 hover:text-white",
          isActive && "bg-brand text-white shadow-card"
        )
      }
    >
      <Icon className="h-4 w-4 shrink-0" />
      <span>{t(label)}</span>
    </NavLink>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col gap-6 bg-sm-900 p-4 md:flex lg:w-60 dark:bg-sm-950">
      <div className="flex items-center gap-2 px-2 pt-1">
        <div className="h-8 w-8 rounded-lg bg-brand" />
        <span className="text-sm font-semibold text-white">COM Dashboard</span>
      </div>
      <nav className="flex flex-col gap-1">
        <p className="px-3 text-[11px] uppercase tracking-wider text-sm-500">Overview</p>
        {main.map((n) => <NavItem key={n.to} {...n} />)}
        <p className="mt-4 px-3 text-[11px] uppercase tracking-wider text-sm-500">Apps</p>
        {apps.map((n) => <NavItem key={n.to} {...n} />)}
        <p className="mt-4 px-3 text-[11px] uppercase tracking-wider text-sm-500">Pages</p>
        {extras.map((n) => <NavItem key={n.to} {...n} />)}
      </nav>
    </aside>
  );
}
