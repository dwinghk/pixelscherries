import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { storage } from "@/lib/storage";

type Locale = "en" | "zh";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = storage.get<Locale>("locale");
    if (saved) return saved;
    const nav = navigator.language.toLowerCase();
    return nav.startsWith("zh") ? "zh" : "en";
  });

  useEffect(() => {
    document.documentElement.lang = locale;
    void i18n.changeLanguage(locale);
    storage.set("locale", locale);
  }, [locale, i18n]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within LocaleProvider");
  return ctx;
}
