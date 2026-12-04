"use client";

import { useEffect } from "react";
import { I18nextProvider } from "react-i18next";
import i18n, { LANGUAGES, LANGUAGE_STORAGE_KEY, type Language } from "@/i18n";

function detectLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved && (LANGUAGES as readonly string[]).includes(saved)) {
      return saved as Language;
    }
  } catch {
    // localStorage can be unavailable (private mode, blocked storage).
  }
  return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const syncHtmlLang = (lng: string) => {
      document.documentElement.lang = lng;
    };
    i18n.on("languageChanged", syncHtmlLang);

    const language = detectLanguage();
    if (language !== i18n.language) {
      i18n.changeLanguage(language);
    }

    return () => {
      i18n.off("languageChanged", syncHtmlLang);
    };
  }, []);

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}
