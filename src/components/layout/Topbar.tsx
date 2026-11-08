import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ArrowLeftRight,
  Bell,
  Check,
  ChevronDown,
  Info,
  Languages,
  LayoutPanelLeft,
  LogOut,
  Maximize2,
  Menu,
  Moon,
  PanelLeft,
  Search,
  SlidersHorizontal,
  Sun,
  User,
} from "lucide-react";
import { accents, useTheme, type Accent } from "@/contexts/ThemeContext";
import { useLocale } from "@/contexts/LocaleContext";
import { useLayout } from "@/contexts/LayoutContext";
import { useToast } from "@/components/ui/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/cn";

const horizontalNav = [
  { to: "/dashboards/analytics", label: "nav.analytics" },
  { to: "/apps/crm", label: "nav.crm" },
  { to: "/apps/kanban", label: "nav.issues" },
  { to: "/apps/calendar", label: "nav.calendar" },
  { to: "/apps/chat", label: "nav.chat" },
  { to: "/ui/components", label: "nav.components" },
];

const secondaryNav = [
  { to: "/dashboards/projects", label: "nav.projectsDashboard" },
  { to: "/dashboards/sales", label: "nav.sales" },
  { to: "/apps/edit-profile", label: "nav.editProfile" },
  { to: "/apps/about", label: "nav.about" },
  { to: "/auth/login", label: "nav.auth" },
  { to: "/auth/coming-soon", label: "nav.comingSoon" },
  { to: "/errors/404", label: "nav.errors" },
];

type Presence = "online" | "away" | "busy" | "offline";

const presenceOptions: { value: Presence; label: string; dot: string }[] = [
  { value: "online", label: "Online", dot: "bg-success" },
  { value: "away", label: "Away", dot: "bg-warning" },
  { value: "busy", label: "Busy", dot: "bg-danger" },
  { value: "offline", label: "Appear offline", dot: "bg-subtle-foreground" },
];

const accentColors: Record<Accent, string> = {
  sunset: "#f59e0b",
  ocean: "#06b6d4",
  violet: "#6366f1",
  forest: "#14b8a6",
  candy: "#ec4899",
};

export function Topbar({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const { theme, accent, toggleTheme, setAccent } = useTheme();
  const { locale, direction, setLocale, setDirection } = useLocale();
  const { collapsed, contentWidth, layout, toggleCollapsed, setContentWidth, setLayout } = useLayout();
  const { toast } = useToast();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [presence, setPresence] = useState<Presence>("online");
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  return (
    <div className="relative">
      <header className="flex h-[calc(3.5rem_+_env(safe-area-inset-top))] items-center gap-2 border-b border-border bg-surface px-4 pt-[env(safe-area-inset-top)] ps-[calc(1rem_+_env(safe-area-inset-left))] pe-[calc(1rem_+_env(safe-area-inset-right))] sm:gap-3">
      {layout === "horizontal" && (
        <Link to="/dashboards/analytics" className="hidden shrink-0 items-center gap-2 sm:flex">
          <div className="size-7 rounded-lg bg-brand" />
          <span className="hidden text-sm font-semibold text-foreground sm:inline">COM Dashboard</span>
        </Link>
      )}
      <button
        onClick={onToggleSidebar}
        className={cn("rounded-md p-3.5 hover:bg-surface-muted", layout === "horizontal" && "lg:hidden")}
        aria-label="Toggle sidebar"
      >
        <Menu className="size-4" />
      </button>
      <div
        className={cn(
          "relative w-64 shrink-0",
          layout === "horizontal" ? "hidden xl:block" : "hidden sm:block"
        )}
      >
        <Search className="absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-subtle-foreground" />
        <Input className="ps-8" placeholder="Search…" />
      </div>
      {layout === "horizontal" && (
        <nav className="hidden items-center gap-1 lg:flex">
          {horizontalNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground",
                  isActive && "font-medium text-primary-text hover:text-primary-text"
                )
              }
            >
              {t(item.label)}
            </NavLink>
          ))}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground">
                More
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {secondaryNav.map((item) => (
                <DropdownMenuItem key={item.to} onClick={() => navigate(item.to)}>
                  {t(item.label)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>
      )}
      <div className="ms-auto flex items-center gap-1">
        <button
          type="button"
          onClick={() => setMobileSearchOpen((open) => !open)}
          className={cn(
            "rounded-md p-3.5 hover:bg-surface-muted",
            layout === "horizontal" ? "xl:hidden" : "sm:hidden"
          )}
          aria-label="Search"
          aria-expanded={mobileSearchOpen}
          aria-controls="mobile-search"
        >
          <Search className="size-4" />
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              className="rounded-md p-3.5 hover:bg-surface-muted"
              aria-label="Preferences"
            >
              <SlidersHorizontal className="size-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" collisionPadding={8} className="w-64">
            <DropdownMenuLabel>Preferences</DropdownMenuLabel>
            <DropdownMenuItem className="gap-2.5 py-2" onClick={() => setLocale(locale === "en" ? "zh" : "en")}>
              <Languages className="size-4 text-subtle-foreground" />
              Switch to {locale === "en" ? "中文" : "English"}
            </DropdownMenuItem>
            <DropdownMenuItem
              className="gap-2.5 py-2"
              onClick={() => setDirection(direction === "ltr" ? "rtl" : "ltr")}
            >
              <ArrowLeftRight className="size-4 text-subtle-foreground" />
              Switch to {direction === "ltr" ? "RTL" : "LTR"}
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2.5 py-2" onClick={toggleTheme}>
              {theme === "dark" ? (
                <Sun className="size-4 text-subtle-foreground" />
              ) : (
                <Moon className="size-4 text-subtle-foreground" />
              )}
              {theme === "dark" ? "Light mode" : "Dark mode"}
            </DropdownMenuItem>
            <div className="px-2 py-1.5" role="group" aria-label="Accent color">
              <p className="mb-1.5 ui-micro font-medium text-subtle-foreground">Accent</p>
              <div className="flex items-center gap-2">
                {accents.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-label={`Accent ${option}`}
                    aria-pressed={accent === option}
                    onClick={() => setAccent(option)}
                    className={cn(
                      "size-5 rounded-full ring-offset-2 ring-offset-surface transition-shadow",
                      accent === option ? "ring-2 ring-border-strong" : "hover:ring-2 hover:ring-border"
                    )}
                    style={{ backgroundColor: accentColors[option] }}
                  />
                ))}
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-2.5 py-2"
              onClick={() => setLayout(layout === "vertical" ? "horizontal" : "vertical")}
            >
              <LayoutPanelLeft className="size-4 text-subtle-foreground rtl:-scale-x-100" />
              {layout === "vertical" ? "Horizontal layout" : "Vertical layout"}
            </DropdownMenuItem>
            <DropdownMenuItem
              className="gap-2.5 py-2"
              onClick={() => setContentWidth(contentWidth === "full" ? "boxed" : "full")}
            >
              <Maximize2 className="size-4 text-subtle-foreground" />
              {contentWidth === "full" ? "Boxed width" : "Full width"}
            </DropdownMenuItem>
            {layout === "vertical" && (
              <DropdownMenuItem className="gap-2.5 py-2" onClick={toggleCollapsed}>
                <PanelLeft className="size-4 text-subtle-foreground rtl:-scale-x-100" />
                {collapsed ? "Expand sidebar" : "Collapse sidebar"}
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <button
          onClick={toggleTheme}
          className="rounded-md p-3.5 hover:bg-surface-muted"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
        <button
          className="relative rounded-md p-3.5 hover:bg-surface-muted"
          aria-label="Notifications (6 unread)"
          onClick={() => toast("You're all caught up")}
        >
          <Bell className="size-4" />
          <span className="absolute end-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-danger px-1 ui-micro font-semibold text-danger-contrast">
            6
          </span>
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-lg p-1 text-start transition-colors hover:bg-surface-muted lg:pe-2">
              <Avatar name="Alex Morgan" size="md" status={presence} />
              <span className="hidden min-w-0 lg:block">
                <span className="block truncate text-sm font-semibold leading-tight text-foreground">
                  Alex Morgan
                </span>
                <span className="block truncate ui-micro leading-tight text-subtle-foreground">@alexmorgan</span>
              </span>
              <ChevronDown className="hidden size-3.5 shrink-0 text-subtle-foreground lg:block" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            collisionPadding={8}
            className="max-h-[calc(100dvh-5rem)] w-72 overflow-y-auto"
          >
            <div className="flex items-center gap-3 px-2 pb-3 pt-1.5">
              <Avatar name="Alex Morgan" size="lg" status={presence} />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">Alex Morgan</p>
                <p className="truncate text-xs text-subtle-foreground">@alexmorgan</p>
                <p className="truncate ui-micro text-subtle-foreground">alex@comdashboard.io</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2.5 py-2" onClick={() => navigate("/apps/edit-profile")}>
              <User className="size-4 text-subtle-foreground" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="gap-2.5 py-2" onClick={() => navigate("/apps/about")}>
              <Info className="size-4 text-subtle-foreground" />
              About COM Dashboard
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Status</DropdownMenuLabel>
            {presenceOptions.map((option) => (
              <DropdownMenuItem
                key={option.value}
                className={cn(
                  "gap-2.5 py-2",
                  presence === option.value && "bg-surface-muted"
                )}
                onClick={() => setPresence(option.value)}
              >
                <span className={cn("size-2.5 rounded-full", option.dot)} />
                {option.label}
                {presence === option.value && <Check className="ms-auto size-4 text-primary-text" />}
              </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="gap-2.5 py-2 text-danger-foreground focus:text-danger-foreground data-[highlighted]:bg-danger-soft"
              onClick={() => toast("Signed out")}
            >
              <LogOut className="size-4 rtl:-scale-x-100" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      </header>
      {mobileSearchOpen && (
        <div
          id="mobile-search"
          role="search"
          className={cn(
            "border-b border-border bg-surface p-3 ps-[calc(1rem_+_env(safe-area-inset-left))] pe-[calc(1rem_+_env(safe-area-inset-right))]",
            layout === "horizontal" ? "xl:hidden" : "sm:hidden"
          )}
        >
          <div className="relative">
            <Search className="absolute start-2.5 top-1/2 size-4 -translate-y-1/2 text-subtle-foreground" />
            <Input className="ps-8" placeholder="Search…" autoFocus />
          </div>
        </div>
      )}
    </div>
  );
}
