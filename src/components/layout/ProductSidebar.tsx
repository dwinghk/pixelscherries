import { NavLink } from "react-router-dom";
import {
  Building2,
  CalendarCheck,
  CalendarDays,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Scissors,
  ScrollText,
  Settings,
  UserRound,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuth } from "@/features/auth/AuthContext";
import { cn } from "@/lib/cn";

interface NavItem {
  to: string;
  labelKey: string;
  icon: LucideIcon;
  end?: boolean;
}

const shopMain: NavItem[] = [
  { to: "/today", labelKey: "nav.today", icon: CalendarCheck },
  { to: "/inbox", labelKey: "nav.inbox", icon: MessageSquare },
  { to: "/calendar", labelKey: "nav.calendar", icon: CalendarDays },
  { to: "/clients", labelKey: "nav.clients", icon: Users },
];

const shopAdmin: NavItem[] = [
  { to: "/services", labelKey: "nav.services", icon: Scissors },
  { to: "/staff", labelKey: "nav.staff", icon: UserRound },
  { to: "/templates", labelKey: "nav.templates", icon: FileText },
  { to: "/settings", labelKey: "nav.settings", icon: Settings },
];

const platform: NavItem[] = [
  { to: "/admin", labelKey: "nav.adminOverview", icon: LayoutDashboard, end: true },
  { to: "/admin/businesses", labelKey: "nav.adminBusinesses", icon: Building2 },
  { to: "/admin/audit", labelKey: "nav.adminAudit", icon: ScrollText },
];

function NavItemLink({
  item,
  onNavigate,
}: {
  item: NavItem;
  onNavigate: () => void;
}) {
  const { t } = useTranslation();
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-inverse-muted transition-colors hover:bg-white/10 hover:text-primary-foreground",
          isActive && "bg-brand text-primary-foreground shadow-card"
        )
      }
    >
      <Icon className="size-4 shrink-0" />
      <span>{t(item.labelKey)}</span>
    </NavLink>
  );
}

function Section({ labelKey, items, onNavigate }: { labelKey: string; items: NavItem[]; onNavigate: () => void }) {
  const { t } = useTranslation();
  return (
    <div className="mt-4 first:mt-0">
      <p className="px-3 pb-1 ui-micro uppercase tracking-wider text-inverse-muted">{t(labelKey)}</p>
      <div className="flex flex-col gap-1">
        {items.map((item) => (
          <NavItemLink key={item.to} item={item} onNavigate={onNavigate} />
        ))}
      </div>
    </div>
  );
}

export function ProductSidebar({
  mobileOpen,
  onCloseMobile,
}: {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}) {
  const { t } = useTranslation();
  const { user } = useAuth();
  if (!user) return null;

  const isPlatform = user.role === "super_admin";
  const sections = isPlatform
    ? [{ labelKey: "nav.sectionPlatform", items: platform }]
    : [
        { labelKey: "nav.sectionWorkspace", items: shopMain },
        ...(user.role === "shop_admin" ? [{ labelKey: "nav.sectionAdmin", items: shopAdmin }] : []),
      ];

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        aria-label={t("common.appName")}
        data-state={mobileOpen ? "open" : "closed"}
        className={cn(
          "fixed inset-y-0 start-0 z-50 flex w-60 flex-col bg-inverse-surface p-4 pt-[calc(1rem_+_env(safe-area-inset-top))] pb-[calc(1rem_+_env(safe-area-inset-bottom))] ps-[calc(1rem_+_env(safe-area-inset-left))] pe-[calc(1rem_+_env(safe-area-inset-right))] transition-transform duration-200",
          mobileOpen ? "visible translate-x-0" : "invisible ltr:-translate-x-full rtl:translate-x-full",
          "md:visible md:static md:z-auto md:ltr:translate-x-0 md:rtl:translate-x-0"
        )}
      >
        <div className="mb-4 flex h-11 items-center gap-2.5 px-2">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand text-primary-foreground">
            <CalendarCheck className="size-4" />
          </div>
          <span className="min-w-0 truncate text-sm font-semibold text-primary-foreground">
            {t("common.appName")}
          </span>
          <button
            type="button"
            aria-label={t("common.closeMenu")}
            onClick={onCloseMobile}
            className="ms-auto rounded-md p-3.5 text-inverse-muted hover:bg-white/10 hover:text-primary-foreground md:hidden"
          >
            <X className="size-4" />
          </button>
        </div>
        <nav className="flex flex-col overflow-y-auto">
          {sections.map((section) => (
            <Section
              key={section.labelKey}
              labelKey={section.labelKey}
              items={section.items}
              onNavigate={onCloseMobile}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}
