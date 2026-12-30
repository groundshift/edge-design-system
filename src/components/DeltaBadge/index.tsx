import Icon from "@/components/Icon";
import { useTranslation } from "react-i18next";
import { tw } from "@/utils/tw";

type Props = {
  /** Fractional change, e.g. -0.124 for a 12.4% drop. Null = no comparison. */
  value: number | null;
  /** Which direction is good news (cost and emissions: "down"). */
  goodWhen: "up" | "down";
  className?: string;
};

/** Changes smaller than this (as a fraction) read as flat. */
export const FLAT_THRESHOLD = 0.005;

const tone = {
  good: "border-success-200 bg-success-50 text-success-700",
  bad: "border-error-200 bg-error-50 text-error-700",
  flat: "border-neutral-300 bg-neutral-100 text-neutral-600",
} as const;

/**
 * Change vs a previous period: arrow + mono %. Green when it moves the good
 * way, red when it moves the bad way, neutral when flat. Renders nothing
 * without a comparison (never "+∞%").
 */
export const DeltaBadge = ({ value, goodWhen, className }: Props) => {
  const { t } = useTranslation();
  if (value === null || !Number.isFinite(value)) return null;

  const flat = Math.abs(value) < FLAT_THRESHOLD;
  const up = value > 0;
  const kind = flat ? "flat" : up === (goodWhen === "up") ? "good" : "bad";

  return (
    <span
      className={tw(
        "relative inline-flex h-[22px] items-center gap-1 border px-1.5 font-mono text-xs font-medium tabular-nums",
        tone[kind],
        className,
      )}
    >
      <Icon
        icon={flat ? "arrow-forward" : "arrow-up"}
        aria-hidden
        className={tw("h-3 w-3 shrink-0", !flat && !up && "rotate-180")}
      />
      {(Math.abs(value) * 100).toFixed(1)}%
      <span className="sr-only">
        {flat
          ? t("components.delta.same")
          : up
            ? t("components.delta.increase")
            : t("components.delta.decrease")}
      </span>
    </span>
  );
};
