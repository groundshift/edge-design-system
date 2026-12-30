import {
  FONT_STYLESHEET,
  LANGUAGE_PICKED_KEY,
  LANGUAGE_STORAGE_KEY,
} from "@/constants/language";
import { isLanguage, LANGUAGES, type Language } from "./languages";

/** The stored language; anything missing or unknown means English. */
export const readLanguage = (): Language => {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isLanguage(stored) ? stored : "en";
  } catch {
    return "en";
  }
};

export const writeLanguage = (language: Language) => {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // Storage blocked (private mode): the choice still applies this visit.
  }
};

/** Adds a language's web-font stylesheet once (Thai and Chinese only). */
export const loadLanguageFont = (language: Language) => {
  const href = FONT_STYLESHEET[language];
  const id = `gs-font-${language}`;
  if (!href || document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = href;
  document.head.appendChild(link);
};

/**
 * Loads every language's font, for language pickers that show each name in
 * its own script ("ไทย", "简体中文"). Google's stylesheets are split by
 * unicode range, so only the glyphs actually drawn are downloaded.
 */
export const loadLanguageNameFonts = () => LANGUAGES.forEach(loadLanguageFont);

/**
 * Sets <html lang> (index.css swaps the fonts from it) and adds the
 * language's font stylesheet once. Mirrors index.html's pre-paint script.
 */
export const applyLanguage = (language: Language) => {
  document.documentElement.lang = language;
  loadLanguageFont(language);
};

export const isLanguageStorageKey = (key: string | null) =>
  key === LANGUAGE_STORAGE_KEY;

/** Marks a language picked on the sign-in / sign-up page (this visit). */
export const markLanguagePicked = () => {
  try {
    sessionStorage.setItem(LANGUAGE_PICKED_KEY, "1");
  } catch {
    // Storage blocked: sign-in will use the account's language instead.
  }
};

/** Whether a language was picked before signing in; clears the mark. */
export const consumeLanguagePicked = () => {
  try {
    const picked = sessionStorage.getItem(LANGUAGE_PICKED_KEY) === "1";
    sessionStorage.removeItem(LANGUAGE_PICKED_KEY);
    return picked;
  } catch {
    return false;
  }
};
