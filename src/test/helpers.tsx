import { createContext, useContext, type ReactNode } from "react";
import { I18nextProvider } from "react-i18next";
import i18next from "i18next";

const LocaleCtx = createContext<string>("en");

export const MockLocaleProvider = ({ children }: { children: ReactNode }) => (
  <LocaleCtx.Provider value="en">
    <I18nextProvider i18n={i18next}>{children}</I18nextProvider>
  </LocaleCtx.Provider>
);

export const useMockLocale = () => useContext(LocaleCtx);
