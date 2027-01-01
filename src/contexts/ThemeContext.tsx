import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { z } from "zod";
import { storage } from "@/lib/storage";

export const accents = ["sunset", "ocean", "violet", "forest", "candy"] as const;
export type Accent = (typeof accents)[number];
export type ThemeMode = "light" | "dark";
const themeModeSchema = z.enum(["light", "dark"]);
const accentSchema = z.enum(accents);

interface ThemeContextValue {
  theme: ThemeMode;
  accent: Accent;
  toggleTheme: () => void;
  setAccent: (a: Accent) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    storage.getValidated("theme", themeModeSchema, "light")
  );
  const [accent, setAccentState] = useState<Accent>(() =>
    storage.getValidated("accent", accentSchema, "sunset")
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    storage.set("theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-accent", accent);
    storage.set("accent", accent);
  }, [accent]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === "dark" ? "light" : "dark")), []);
  const setAccent = useCallback((a: Accent) => setAccentState(a), []);

  const value = useMemo(() => ({ theme, accent, toggleTheme, setAccent }), [theme, accent, toggleTheme, setAccent]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
