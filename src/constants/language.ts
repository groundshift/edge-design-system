/**
 * localStorage key for the app language ("en" | "th" | "ms" | "zh-CN").
 * index.html's pre-paint script repeats it; change both together.
 */
export const LANGUAGE_STORAGE_KEY = "gs-language";

/**
 * sessionStorage flag: the language was picked on the sign-in / sign-up
 * page during this visit, so LanguageSync saves it to the account instead
 * of replacing it with the account's language.
 */
export const LANGUAGE_PICKED_KEY = "gs-language-picked";

/**
 * Web fonts loaded only while their language is active (English and Malay
 * use the fonts index.css always loads). index.html's pre-paint script
 * repeats these URLs; change both together.
 */
export const FONT_STYLESHEET: Partial<Record<string, string>> = {
  th: "https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;600&display=swap",
  "zh-CN":
    "https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;600&display=swap",
};
