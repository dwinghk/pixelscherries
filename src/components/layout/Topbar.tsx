import { Search, Sun, Moon, Bell, LogOut, Menu } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { useLocale } from "@/contexts/LocaleContext";
import { useToast } from "@/components/ui/toast-provider";
import { Avatar } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

export function Topbar({ onToggleSidebar }: { onToggleSidebar: () => void }) {
  const { theme, toggleTheme, setAccent } = useTheme();
  const { locale, setLocale } = useLocale();
  const { toast } = useToast();

  return (
    <header className="flex h-14 items-center gap-3 border-b border-sm-200 bg-white px-4 dark:border-sm-800 dark:bg-sm-900">
      <button
        onClick={onToggleSidebar}
        className="rounded-md p-2 hover:bg-sm-100 dark:hover:bg-sm-800"
        aria-label="Toggle sidebar"
      >
        <Menu className="h-4 w-4" />
      </button>
      <div className="relative hidden w-64 shrink-0 sm:block">
        <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-sm-400" />
        <Input className="pl-8" placeholder="Search…" />
      </div>
      <div className="ml-auto flex items-center gap-1">
        <button onClick={toggleTheme} className="rounded-md p-2 hover:bg-sm-100 dark:hover:bg-sm-800" aria-label="Toggle theme">
          {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <button className="relative rounded-md p-2 hover:bg-sm-100 dark:hover:bg-sm-800" aria-label="Notifications" onClick={() => toast("You're all caught up")}>
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="ml-1 rounded-md p-1 hover:bg-sm-100 dark:hover:bg-sm-800">
              <Avatar name="Alex Morgan" size="sm" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setLocale(locale === "en" ? "zh" : "en")}>
              Switch to {locale === "en" ? "中文" : "English"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAccent("sunset")}>Accent: Sunset</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAccent("ocean")}>Accent: Ocean</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAccent("violet")}>Accent: Violet</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAccent("forest")}>Accent: Forest</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setAccent("candy")}>Accent: Candy</DropdownMenuItem>
            <DropdownMenuItem onClick={() => toast("Logged out")}>
              <LogOut className="h-4 w-4" /> Log out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}