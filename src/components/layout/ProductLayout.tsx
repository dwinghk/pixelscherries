import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import { useTheme } from "@/contexts/ThemeContext";
import { ProductSidebar } from "./ProductSidebar";
import { ProductTopbar } from "./ProductTopbar";

export function ProductLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setAccent } = useTheme();

  useEffect(() => {
    setAccent("forest");
  }, [setAccent]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <div data-testid="product-shell" className="flex min-h-dvh">
      <ProductSidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <ProductTopbar onToggleSidebar={() => setMobileOpen((open) => !open)} />
        <main className="min-w-0 flex-1 p-4 pb-[calc(1rem_+_env(safe-area-inset-bottom))] ps-[calc(1rem_+_env(safe-area-inset-left))] pe-[calc(1rem_+_env(safe-area-inset-right))] md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
