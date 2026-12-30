import { themeColor } from "@/theme/themeColor";

/**
 * Edge Mono data-viz palette. The UI is mono; colour lives only in chart
 * marks. Hue says the metric (money = terracotta, carbon = stone), lightness
 * says the rank (in light, index 0 = darkest = most important). Never use
 * these in UI chrome, and never use success / warning / error in charts.
 *
 * Every value is a theme colour: the hex lives in src/index.css (--gs-*),
 * light on :root and dark on .dark, so charts follow the theme. In dark,
 * money keeps its order; carbon and neutral invert, so the most important
 * rank is the lightest. The data colours stay out of tailwind.config.js on
 * purpose, so there's no bg-money-1 class to misuse in UI chrome.
 */

// Chrome: same values as the console's FieldChart.
export const INK = themeColor("neutral-900");
export const GRID = themeColor("neutral-200");
export const AXIS = themeColor("neutral-500");

const ranks = (name: string) =>
  [1, 2, 3, 4, 5].map((rank) => themeColor(`${name}-${rank}`));

// Money = terracotta (#C45332 → #E6CFB8), carbon = stone (neutral-800 → 200
// in light, inverted in dark).
export const MONEY_RAMP = ranks("money");
export const CARBON_RAMP = ranks("carbon");

/**
 * Neutral ramp (neutral-800 → 300 in light, inverted in dark) for data that
 * should read as structure rather than a metric.
 */
export const NEUTRAL_RAMP = ranks("viz-neutral");

/**
 * Everything past the top N: in light neutral-200, one step lighter than
 * the last carbon / neutral shade so "Other" never blends into the smallest
 * ranked item; in dark #44403C, one step below the last carbon rank shown and
 * still above the gridlines. Carbon charts show at most 4 ranked items for
 * the same reason (CARBON_RAMP[4] is the gridline colour in light).
 */
export const OTHER = themeColor("viz-other");

export type Ramp = "money" | "carbon" | "neutral";

export const RAMPS: Record<Ramp, string[]> = {
  money: MONEY_RAMP,
  carbon: CARBON_RAMP,
  neutral: NEUTRAL_RAMP,
};
