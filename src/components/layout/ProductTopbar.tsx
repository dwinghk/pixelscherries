import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ChevronDown, Languages, LogOut, Menu, Moon, Sun } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/toast-provider";
import { useLocale } from "@/contexts/LocaleContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useAuth } from "@/features/auth/AuthContext";
import type { Role } from "@/features/auth/types";

const ROLE_LABEL_KEYS: Record<Role, string> = {
  super_admin: "common.roleSuperAdmin",
  shop_admin: "common.roleShopAdmin",
  staff: "common.roleStaff",
};

export function ProductTopbar({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { locale, setLocale } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const navigate = useNavigate();

  if (!user) return null;

  const roleLabel = t(ROLE_LABEL_KEYS[user.role]);

  const signOut = async () => {
    const succeeded = await logout();
    if (!succeeded) {
      toast(t("common.signOutFailed"));
      return;
    }
    toast(t("common.signedOut"));
    navigate("/login", { replace: true });
  };

  return (
    <header className="flex h-[calc(3.5rem_+_env(safe-area-inset-top))] items-center gap-2 border-b border-border bg-surface px-4 pt-[env(safe-area-inset-top)] ps-[calc(1rem_+_env(safe-area-inset-left))] pe-[calc(1rem_+_env(safe-area-inset-right))] sm:gap-3">
      <button
        type="button"
        onClick={onToggleSidebar}
        className="rounded-md p-3.5 hover:bg-surface-muted md:hidden"
        aria-label={t("common.openMenu")}
      >
        <Menu className="size-4" />
      </button>
      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">
          {user.businessName ?? t("common.appName")}
        </p>
        <p className="truncate ui-micro text-subtle-foreground">{roleLabel}</p>
      </div>
      <div className="ms-auto flex items-center gap-1">
        <button
          type="button"
          onClick={() => setLocale(locale === "en" ? "zh" : "en")}
          className="rounded-md p-3.5 hover:bg-surface-muted"
          aria-label={t("common.language")}
          title={locale === "en" ? t("common.traditionalChinese") : t("common.english")}
        >
          <Languages className="size-4" />
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-md p-3.5 hover:bg-surface-muted"
          aria-label={theme === "dark" ? t("common.lightMode") : t("common.darkMode")}
        >
          {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg p-1 text-start transition-colors hover:bg-surface-muted sm:pe-2"
              aria-label={t("common.account")}
            >
              <Avatar name={user.name} size="md" />
              <span className="hidden min-w-0 sm:block">
                <span className="block truncate text-sm font-semibold leading-tight text-foreground">
                  {user.name}
                </span>
                <span className="block truncate ui-micro leading-tight text-subtle-foreground">
                  {user.email}
                </span>
              </span>
              <ChevronDown className="hidden size-3.5 shrink-0 text-subtle-foreground sm:block" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" collisionPadding={8} className="w-64">
            <div className="flex items-center gap-3 px-2 pb-3 pt-1.5">
              <Avatar name={user.name} size="lg" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
                <p className="truncate text-xs text-subtle-foreground">{user.email}</p>
                <p className="truncate ui-micro text-subtle-foreground">{roleLabel}</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="gap-2.5 py-2" onClick={() => void signOut()}>
              <LogOut className="size-4 text-subtle-foreground rtl:-scale-x-100" />
              {t("common.signOut")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
