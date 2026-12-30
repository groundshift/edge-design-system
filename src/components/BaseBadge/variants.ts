/**
 * 90 / 10 palette: neutral carries everything (`faded` for what's past or
 * inactive, e.g. "Archived"; `default` dim; `strong` bright, e.g. "in
 * progress"); success / warning / error carry status meaning only — never
 * use them decoratively.
 */
export type BadgeVariant =
  "faded" | "default" | "strong" | "success" | "warning" | "error";

/** Light pairs: a 50 tint, a 200 border and 700 text. */
export const BADGE_VARIANT_CLASS: Record<BadgeVariant, string> = {
  faded: "border-neutral-200 bg-neutral-50 text-neutral-400",
  default: "border-neutral-300 bg-neutral-100 text-neutral-600",
  strong: "border-neutral-500 bg-neutral-100 text-neutral-900",
  success: "border-success-200 bg-success-50 text-success-700",
  warning: "border-warning-200 bg-warning-50 text-warning-700",
  error: "border-error-200 bg-error-50 text-error-700",
};
