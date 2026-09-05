import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  ClipboardList,
  Users,
  FolderKanban,
  MessageSquare,
  Mail,
  Component,
  Lock,
  ShieldAlert,
  ChevronDown,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { cn } from "@/lib/cn";
import { componentList } from "@/features/showcase/components-list";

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
  { to: "/auth/login", icon: Lock, label: "nav.auth" },
  { to: "/errors/404", icon: ShieldAlert, label: "nav.errors" },
];

const subItemClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "flex items-center gap-2 rounded-lg px-3 py-1.5 pl-9 text-sm text-sm-400 transition-colors hover:bg-sm-800/70 hover:text-white",
    isActive && "text-[var(--acc-1)] font-medium"
  );

function NavItem({ to, icon: Icon, label, collapsed }: { to: string; icon: typeof Users; label: string; collapsed: boolean }) {
  const { t } = useTranslation();
  return (
    <NavLink
      to={to}
      title={collapsed ? t(label) : undefined}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-sm-300 transition-colors hover:bg-sm-800/70 hover:text-white",
          collapsed && "justify-center px-0",
          isActive && "bg-brand text-white shadow-card"
        )
      }
    >
      <Icon className="h-4 w-4 shrink-0" />
      {!collapsed && <span>{t(label)}</span>}
    </NavLink>
  );
}

function ComponentsGroup({ collapsed }: { collapsed: boolean }) {
  const [open, setOpen] = useState(true);
  const { t } = useTranslation();

  if (collapsed) {
    return (
      <NavLink
        to="/ui/components"
        title={t("nav.components")}
        className={({ isActive }) =>
          cn(
            "flex items-center justify-center gap-3 rounded-lg px-0 py-2 text-sm text-sm-300 transition-colors hover:bg-sm-800/70 hover:text-white",
            isActive && "bg-brand text-white shadow-card"
          )
        }
      >
        <Component className="h-4 w-4 shrink-0" />
      </NavLink>
    );
  }

  return (
    <div className="mt-4">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-sm-300 transition-colors hover:bg-sm-800/70 hover:text-white"
      >
        <Component className="h-4 w-4 shrink-0" />
        <span>{t("nav.components")}</span>
        <ChevronDown className={cn("ml-auto h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="mt-1 flex flex-col gap-0.5">
          <NavLink to="/ui/components" className={subItemClass}>
            <span>Overview</span>
          </NavLink>
          {componentList.map((entry) => (
            <NavLink key={entry.id} to={`/ui/components/${entry.id}`} className={subItemClass}>
              <span>{entry.label}</span>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar({ collapsed, mobileOpen, onCloseMobile }: { collapsed: boolean; mobileOpen: boolean; onCloseMobile: () => void }) {
  return (
    <>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden" onClick={onCloseMobile} aria-hidden />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-60 flex-col bg-sm-900 p-4 transition-[width,transform] duration-200 dark:bg-sm-950",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
          "md:static md:z-auto md:translate-x-0",
          collapsed ? "md:w-16 md:px-2" : "md:w-60"
        )}
      >
        <div className={cn("flex items-center gap-2 px-2 pt-1", collapsed && "justify-center px-0")}>
          <div className="h-8 w-8 shrink-0 rounded-lg bg-brand" />
          {!collapsed && <span className="text-sm font-semibold text-white">COM Dashboard</span>}
        </div>
        <nav className="flex flex-col gap-1 overflow-y-auto">
          {!collapsed && <p className="px-3 text-[11px] uppercase tracking-wider text-sm-500">Overview</p>}
          {main.map((n) => <NavItem key={n.to} {...n} collapsed={collapsed} />)}
          {!collapsed && <p className="mt-4 px-3 text-[11px] uppercase tracking-wider text-sm-500">Apps</p>}
          {apps.map((n) => <NavItem key={n.to} {...n} collapsed={collapsed} />)}
          <ComponentsGroup collapsed={collapsed} />
          {!collapsed && <p className="mt-4 px-3 text-[11px] uppercase tracking-wider text-sm-500">Pages</p>}
          {extras.map((n) => <NavItem key={n.to} {...n} collapsed={collapsed} />)}
        </nav>
      </aside>
    </>
  );
}