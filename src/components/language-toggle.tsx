"use client";

import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import { LANGUAGE_STORAGE_KEY } from "@/i18n";

export function LanguageToggle() {
  const { t, i18n } = useTranslation();
  const current = i18n.language === "en" ? "en" : "es";
  const next = current === "es" ? "en" : "es";

  const switchLanguage = () => {
    i18n.changeLanguage(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Ignore: the choice just won't be remembered.
    }
  };

  return (
    <button
      onClick={switchLanguage}
      className="p-2.5 rounded-xl glass hover:border-indigo-500/50 transition-all text-slate-500 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400 flex items-center gap-2 text-sm font-semibold h-[42px]"
      aria-label={t("ui.switchLanguage")}
      title={t("ui.switchLanguage")}
    >
      <Languages size={18} />
      <span className="uppercase">{next}</span>
    </button>
  );
}
