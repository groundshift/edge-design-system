import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enCommon from "./locales/en/common.json";
import { isLanguage, type Language } from "./languages";
import {
  applyLanguage,
  isLanguageStorageKey,
  readLanguage,
  writeLanguage,
} from "./languagePreference";

export const NAMESPACES = ["common"] as const;

/** English is bundled; every other language is its own lazy chunk. */
const loaders = import.meta.glob<{ default: Record<string, unknown> }>([
  "./locales/*/*.json",
  "!./locales/en/*.json",
]);

const loadLanguage = async (language: Language) => {
  if (language === "en") return;
  await Promise.all(
    NAMESPACES.filter((ns) => !i18n.hasResourceBundle(language, ns)).map(
      async (ns) => {
        const load = loaders[`./locales/${language}/${ns}.json`];
        if (!load) return;
        const bundle = await load();
        i18n.addResourceBundle(language, ns, bundle.default);
      },
    ),
  );
};

/** Switches the app language and remembers it on this device. */
export const setLanguage = async (language: Language) => {
  await loadLanguage(language);
  await i18n.changeLanguage(language);
  writeLanguage(language);
  applyLanguage(language);
};

/** The language on screen (English until i18next is ready). */
export const currentLanguage = (): Language => {
  const resolved = i18n.resolvedLanguage;
  return isLanguage(resolved) ? resolved : "en";
};

/**
 * Starts i18next in `language` before the first render (main.tsx), so text
 * never flashes in English, and follows language changes made in other
 * tabs, like ThemeProvider does for the theme.
 */
export const initI18n = async (language: Language) => {
  await i18n.use(initReactI18next).init({
    resources: {
      en: {
        common: enCommon,
      },
    },
    lng: "en",
    fallbackLng: "en",
    load: "currentOnly",
    ns: NAMESPACES,
    defaultNS: "common",
    interpolation: { escapeValue: false },
  });
  await setLanguage(language);

  window.addEventListener("storage", (event) => {
    if (isLanguageStorageKey(event.key)) {
      void setLanguage(readLanguage());
    }
  });
};
