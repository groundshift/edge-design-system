import { currentLanguage } from ".";
import { DATE_FNS_LOCALE, INTL_LOCALE } from "./languages";

/** The Intl locale for the language on screen (en → "en-US"). */
export const intlLocale = () => INTL_LOCALE[currentLanguage()];

/** The date-fns locale for the language on screen (DayPicker). */
export const dateFnsLocale = () => DATE_FNS_LOCALE[currentLanguage()];

/**
 * Named date styles: each language puts the parts in its own order. English
 * matches the date-fns patterns these replace (in brackets).
 */
const DATE_STYLES = {
  /** Oct 19 ("MMM d") */
  day: { month: "short", day: "numeric" },
  /** Oct 19, 2026 ("MMM d, yyyy") */
  date: { month: "short", day: "numeric", year: "numeric" },
  /** Oct 09, 2026 ("MMM dd, yyyy") */
  dateField: { month: "short", day: "2-digit", year: "numeric" },
  /** Oct 2026 ("MMM yyyy") */
  month: { month: "short", year: "numeric" },
  /** October 2026 ("MMMM yyyy") */
  monthLong: { month: "long", year: "numeric" },
  /** Oct 26 ("MMM yy") */
  monthShort: { month: "short", year: "2-digit" },
  /** Mon, Oct 19 ("EEE, MMM d") */
  weekdayDay: { weekday: "short", month: "short", day: "numeric" },
  /** 14:30 ("HH:mm") */
  time: { hour: "2-digit", minute: "2-digit", hourCycle: "h23" },
  /** Oct 19, 14:30 ("MMM d, HH:mm") */
  dayTime: {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  },
} satisfies Record<string, Intl.DateTimeFormatOptions>;

export type DateStyle = keyof typeof DATE_STYLES;

/** A date for display in the current language: formatDate(d, "date"). */
export const formatDate = (value: Date | number | string, style: DateStyle) =>
  new Intl.DateTimeFormat(intlLocale(), DATE_STYLES[style]).format(
    typeof value === "string" ? new Date(value) : value,
  );

/**
 * "a, b and c" in the current language (`Intl.ListFormat` conjunction).
 * Thai puts a space before "และ" between items, which ICU's two-item
 * pattern leaves out ("เข้า 3และออก 3" → "เข้า 3 และออก 3").
 */
export const formatList = (items: string[]) =>
  new Intl.ListFormat(intlLocale(), { type: "conjunction" })
    .formatToParts(items)
    .map((part) =>
      part.type === "literal" &&
      currentLanguage() === "th" &&
      !/^\s/.test(part.value)
        ? ` ${part.value}`
        : part.value,
    )
    .join("");
