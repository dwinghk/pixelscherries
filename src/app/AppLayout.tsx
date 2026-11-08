import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { LayoutProvider, useLayout } from "@/contexts/LayoutContext";
import { cn } from "@/lib/cn";

function LayoutShell() {
  const { collapsed, contentWidth, layout, toggleCollapsed } = useLayout();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSidebar = () => {
    if (layout === "horizontal") {
      setMobileOpen((o) => !o);
      return;
    }
    if (window.matchMedia("(min-width: 768px)").matches) {
      toggleCollapsed();
    } else {
      setMobileOpen((o) => !o);
    }
  };

  return (
    <div data-testid="app-shell" className="flex min-h-dvh">
      <Sidebar
        collapsed={layout === "vertical" ? collapsed : false}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        horizontal={layout === "horizontal"}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onToggleSidebar={toggleSidebar} />
        <main className={cn("min-w-0 flex-1 p-4 pb-[calc(1rem_+_env(safe-area-inset-bottom))] ps-[calc(1rem_+_env(safe-area-inset-left))] pe-[calc(1rem_+_env(safe-area-inset-right))] md:p-6", contentWidth === "boxed" && "mx-auto w-full max-w-7xl")}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function AppLayout() {
  return (
    <LayoutProvider>
      <LayoutShell />
    </LayoutProvider>
  );
}