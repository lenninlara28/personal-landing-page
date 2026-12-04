import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import es from "./locales/es";
import en from "./locales/en";

export const LANGUAGES = ["es", "en"] as const;
export type Language = (typeof LANGUAGES)[number];
export const LANGUAGE_STORAGE_KEY = "language";

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      es: { translation: es },
      en: { translation: en },
    },
    // The static HTML is rendered in Spanish; the visitor's language is
    // applied on the client by <I18nProvider /> to avoid hydration mismatches.
    lng: "es",
    fallbackLng: "es",
    supportedLngs: LANGUAGES,
    returnObjects: true,
    interpolation: { escapeValue: false },
  });
}

export default i18n;
