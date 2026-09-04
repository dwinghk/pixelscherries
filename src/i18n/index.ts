import i18next, { type TFunction } from "i18next";
import { initReactI18next } from "react-i18next";
import { namespaces } from "./namespaces";
import en from "./en";
import zh from "./zh";

const resources = { en, zh };
const baseOptions = {
  resources,
  fallbackLng: "en",
  supportedLngs: ["en", "zh"],
  defaultNS: "common",
  ns: namespaces,
  nsSeparator: ".",
  interpolation: { escapeValue: false },
};

function ensureInited(lng: string): Promise<void> {
  if (i18next.isInitialized) {
    return i18next.changeLanguage(lng).then(() => undefined);
  }
  return i18next.use(initReactI18next).init({ ...baseOptions, lng }).then(() => undefined);
}

export async function initI18n(lng?: string): Promise<TFunction> {
  const resolved = lng ?? (navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en");
  await ensureInited(resolved);
  return i18next.t;
}

export async function createTranslator(lng: string): Promise<(key: string) => string> {
  await ensureInited(lng);
  return (key: string) => i18next.t(key);
}
