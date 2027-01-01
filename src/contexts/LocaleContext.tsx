import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { DirectionProvider } from "@radix-ui/react-direction";
import { z } from "zod";
import { DirectionContext, type Direction } from "./DirectionContext";
import { storage } from "@/lib/storage";

type Locale = "en" | "zh";
const localeSchema = z.enum(["en", "zh"]);
const directionSchema = z.enum(["ltr", "rtl"]);

interface LocaleContextValue {
  locale: Locale;
  direction: Direction;
  setLocale: (l: Locale) => void;
  setDirection: (d: Direction) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const [locale, setLocaleState] = useState<Locale>(() =>
    storage.getValidated("locale-v2", localeSchema, "en")
  );
  const [direction, setDirectionState] = useState<Direction>(
    () => storage.getValidated("direction", directionSchema, "ltr")
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    void i18n.changeLanguage(locale);
    storage.set("locale-v2", locale);
  }, [locale, i18n]);

  useLayoutEffect(() => {
    document.documentElement.dir = direction;
    storage.set("direction", direction);
  }, [direction]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const setDirection = useCallback((d: Direction) => setDirectionState(d), []);

  const value = useMemo(
    () => ({ locale, direction, setLocale, setDirection }),
    [locale, direction, setLocale, setDirection]
  );

  return (
    <LocaleContext.Provider value={value}>
      <DirectionContext.Provider value={direction}>
        <DirectionProvider dir={direction}>{children}</DirectionProvider>
      </DirectionContext.Provider>
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
