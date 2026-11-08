import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { storage } from "@/lib/storage";

export type ContentWidth = "full" | "boxed";
export type LayoutVariant = "vertical" | "horizontal";

interface LayoutContextValue {
  collapsed: boolean;
  contentWidth: ContentWidth;
  layout: LayoutVariant;
  toggleCollapsed: () => void;
  setContentWidth: (width: ContentWidth) => void;
  setLayout: (layout: LayoutVariant) => void;
}

const LayoutContext = createContext<LayoutContextValue | null>(null);

export function LayoutProvider({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(() => storage.get<boolean>("layout:collapsed") ?? false);
  const [contentWidth, setContentWidthState] = useState<ContentWidth>(
    () => storage.get<ContentWidth>("layout:width") ?? "full"
  );
  const [layout, setLayoutState] = useState<LayoutVariant>(
    () => storage.get<LayoutVariant>("layout:variant") ?? "vertical"
  );

  useEffect(() => {
    storage.set("layout:collapsed", collapsed);
  }, [collapsed]);

  useEffect(() => {
    storage.set("layout:width", contentWidth);
  }, [contentWidth]);

  useEffect(() => {
    storage.set("layout:variant", layout);
  }, [layout]);

  const toggleCollapsed = useCallback(() => setCollapsed((value) => !value), []);
  const setContentWidth = useCallback((width: ContentWidth) => setContentWidthState(width), []);
  const setLayout = useCallback((next: LayoutVariant) => setLayoutState(next), []);

  const value = useMemo(
    () => ({ collapsed, contentWidth, layout, toggleCollapsed, setContentWidth, setLayout }),
    [collapsed, contentWidth, layout, toggleCollapsed, setContentWidth, setLayout]
  );

  return <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>;
}

export function useLayout(): LayoutContextValue {
  const context = useContext(LayoutContext);
  if (!context) throw new Error("useLayout must be used within LayoutProvider");
  return context;
}
