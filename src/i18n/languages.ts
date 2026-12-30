import type { Locale } from "date-fns";
import type { ParseKeys } from "i18next";
import { enUS, ms, th, zhCN } from "date-fns/locale";

export const LANGUAGES = ["en", "th", "ms", "zh-CN"] as const;

export type Language = (typeof LANGUAGES)[number];

export const isLanguage = (value: unknown): value is Language =>
  LANGUAGES.includes(value as Language);

/** Every language switch, in order; names are always in their own script. */
export const LANGUAGE_OPTIONS: { value: Language; label: string }[] = [
  { value: "en", label: "English" },
  { value: "th", label: "ไทย" },
  { value: "ms", label: "Bahasa Melayu" },
  { value: "zh-CN", label: "简体中文" },
];

/** Each language's name in the current UI language (`t(LANGUAGE_NAME_KEY.th)`). */
export const LANGUAGE_NAME_KEY: Record<Language, ParseKeys<"common">> = {
  en: "language.name.en",
  th: "language.name.th",
  ms: "language.name.ms",
  "zh-CN": "language.name.zhCN",
};

/**
 * The Intl locale behind each language. Thai pins the Gregorian calendar:
 * plain "th-TH" formats years in the Buddhist era (2026 → 2569).
 */
export const INTL_LOCALE: Record<Language, string> = {
  en: "en-US",
  th: "th-TH-u-ca-gregory",
  ms: "ms-MY",
  "zh-CN": "zh-CN",
};

/** date-fns locales, for DayPicker and date-fns' own words. */
export const DATE_FNS_LOCALE: Record<Language, Locale> = {
  en: enUS,
  th,
  ms,
  "zh-CN": zhCN,
};
