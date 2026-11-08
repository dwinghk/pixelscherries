import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  TrendingUp,
  ClipboardList,
  Users,
  ListTodo,
  CalendarDays,
  MessageSquare,
  UserCircle,
  Info,
  Component,
  Lock,
  Hourglass,
  ShieldAlert,
  ChevronDown,
  X,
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
  { to: "/apps/kanban", icon: ListTodo, label: "nav.issues" },
  { to: "/apps/calendar", icon: CalendarDays, label: "nav.calendar" },
  { to: "/apps/chat", icon: MessageSquare, label: "nav.chat" },
  { to: "/apps/edit-profile", icon: UserCircle, label: "nav.editProfile" },
  { to: "/apps/about", icon: Info, label: "nav.about" },
];
const extras = [
  { to: "/auth/login", icon: Lock, label: "nav.auth" },
  { to: "/auth/coming-soon", icon: Hourglass, label: "nav.comingSoon" },
  { to: "/errors/404", icon: ShieldAlert, label: "nav.errors" },
];

const subItemClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    "flex items-center gap-2 rounded-lg py-1.5 ps-10 pe-3 text-sm text-inverse-muted transition-colors hover:bg-white/10 hover:text-primary-foreground",
    isActive && "text-inverse-accent font-medium"
  );

function NavItem({
  to,
  icon: Icon,
  label,
  collapsed,
  onNavigate,
}: {
  to: string;
  icon: typeof Users;
  label: string;
  collapsed: boolean;
  onNavigate?: () => void;
}) {
  const { t } = useTranslation();
  return (
    <NavLink
      to={to}
      title={collapsed ? t(label) : undefined}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-inverse-muted transition-colors hover:bg-white/10 hover:text-primary-foreground",
          collapsed && "justify-center px-0",
          isActive && "bg-brand text-primary-foreground shadow-card"
        )
      }
    >
      <Icon className="size-4 shrink-0" />
      {!collapsed && <span>{t(label)}</span>}
    </NavLink>
  );
}

function ComponentsGroup({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const [open, setOpen] = useState(true);
  const { t } = useTranslation();

  if (collapsed) {
    return (
      <NavLink
        to="/ui/components"
        title={t("nav.components")}
        onClick={onNavigate}
        className={({ isActive }) =>
          cn(
            "flex items-center justify-center gap-3 rounded-lg px-0 py-2 text-sm text-inverse-muted transition-colors hover:bg-white/10 hover:text-primary-foreground",
            isActive && "bg-brand text-primary-foreground shadow-card"
          )
        }
      >
        <Component className="size-4 shrink-0" />
      </NavLink>
    );
  }

  return (
    <div className="mt-4">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-inverse-muted transition-colors hover:bg-white/10 hover:text-primary-foreground"
      >
        <Component className="size-4 shrink-0" />
        <span>{t("nav.components")}</span>
        <ChevronDown className={cn("ms-auto size-4 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="mt-1 flex flex-col gap-0.5">
          <NavLink to="/ui/components" className={subItemClass} onClick={onNavigate}>
            <span>Overview</span>
          </NavLink>
          {componentList.map((entry) => (
            <NavLink
              key={entry.id}
              to={`/ui/components/${entry.id}`}
              className={subItemClass}
              onClick={onNavigate}
            >
              <span>{entry.label}</span>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}

function SectionLabel({ children, spaced }: { children: string; spaced?: boolean }) {
  return (
    <p className={cn("px-3 pb-1 ui-micro uppercase tracking-wider text-inverse-muted", spaced && "mt-5")}>{children}</p>
  );
}

export function Sidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
  horizontal = false,
}: {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  horizontal?: boolean;
}) {
  const [desktop, setDesktop] = useState(() =>
    typeof window === "undefined" ? true : window.matchMedia("(min-width: 768px)").matches
  );
  const [wide, setWide] = useState(() =>
    typeof window === "undefined" ? true : window.matchMedia("(min-width: 1024px)").matches
  );

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const wideQuery = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      setDesktop(desktopQuery.matches);
      setWide(wideQuery.matches);
    };
    update();
    desktopQuery.addEventListener("change", update);
    wideQuery.addEventListener("change", update);
    return () => {
      desktopQuery.removeEventListener("change", update);
      wideQuery.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseMobile();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, onCloseMobile]);

  const hidden = !mobileOpen && (horizontal ? !wide : !desktop);

  return (
    <>
      {mobileOpen && (
        <div
          className={cn("fixed inset-0 z-40 bg-black/50 backdrop-blur-sm", horizontal ? "lg:hidden" : "md:hidden")}
          onClick={onCloseMobile}
          aria-hidden
        />
      )}
      <aside
        aria-hidden={hidden || undefined}
        inert={hidden || undefined}
        className={cn(
          "fixed inset-y-0 start-0 z-50 flex w-60 flex-col bg-inverse-surface p-4 pt-[calc(1rem_+_env(safe-area-inset-top))] pb-[calc(1rem_+_env(safe-area-inset-bottom))] ps-[calc(1rem_+_env(safe-area-inset-left))] pe-[calc(1rem_+_env(safe-area-inset-right))] transition-[width,transform] duration-200",
          mobileOpen ? "translate-x-0" : "ltr:-translate-x-full rtl:translate-x-full",
          horizontal
            ? "lg:hidden"
            : cn("md:static md:z-auto md:translate-x-0 md:ltr:translate-x-0 md:rtl:translate-x-0", collapsed ? "md:w-16 md:px-2" : "md:w-60")
        )}
      >
        <div className={cn("mb-4 flex h-11 items-center gap-2.5 px-3", collapsed && "mb-4 justify-center px-0")}>
          <div className="size-8 shrink-0 rounded-lg bg-brand" />
          {!collapsed && <span className="whitespace-nowrap text-sm font-semibold text-primary-foreground">COM Dashboard</span>}
          <button
            type="button"
            aria-label="Close menu"
            onClick={onCloseMobile}
            className={cn(
              "ms-auto rounded-md p-3.5 text-inverse-muted hover:bg-white/10 hover:text-primary-foreground",
              horizontal ? "lg:hidden" : "md:hidden"
            )}
          >
            <X className="size-4" />
          </button>
        </div>
        <nav className="flex flex-col gap-1 overflow-y-auto">
          {!collapsed && <SectionLabel>Overview</SectionLabel>}
          {main.map((n) => <NavItem key={n.to} {...n} collapsed={collapsed} onNavigate={onCloseMobile} />)}
          {!collapsed && <SectionLabel spaced>Apps</SectionLabel>}
          {apps.map((n) => <NavItem key={n.to} {...n} collapsed={collapsed} onNavigate={onCloseMobile} />)}
          <ComponentsGroup collapsed={collapsed} onNavigate={onCloseMobile} />
          {!collapsed && <SectionLabel spaced>Pages</SectionLabel>}
          {extras.map((n) => <NavItem key={n.to} {...n} collapsed={collapsed} onNavigate={onCloseMobile} />)}
        </nav>
      </aside>
    </>
  );
}