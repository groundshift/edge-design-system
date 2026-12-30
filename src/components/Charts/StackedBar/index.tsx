import { OTHER, RAMPS, type Ramp } from "../dataViz";
import { useTranslation } from "react-i18next";
import { intlLocale } from "@/i18n/format";

export type StackedItem = { label: string; value: number };

type Props = {
  items: StackedItem[];
  ramp: Ramp;
  /** Items past this rank are summed into "Other". */
  maxItems?: number;
  /**
   * The whole the shares are taken of. Defaults to the sum of `items`;
   * pass the real total when `items` is only a top-N list so the "Other"
   * slice covers everything else.
   */
  total?: number;
  formatValue?: (value: number) => string;
  height?: number;
};

const defaultFormat = (n: number) =>
  n.toLocaleString(intlLocale(), { maximumFractionDigits: 1 });

const pct = (value: number, total: number) =>
  total > 0 ? `${Math.round((value / total) * 100)}%` : "0%";

/**
 * 100% stacked bar on a ramp (darkest = biggest), top N + Other, with a
 * legend that carries the value and share. Square segments, no gaps.
 */
export const StackedBar = ({
  items,
  ramp,
  maxItems = 5,
  total,
  formatValue = defaultFormat,
  height = 28,
}: Props) => {
  const { t } = useTranslation();
  const sorted = [...items]
    .filter((item) => item.value > 0)
    .sort((a, b) => b.value - a.value);
  const top = sorted.slice(0, maxItems);
  const topSum = top.reduce((sum, item) => sum + item.value, 0);
  const whole = Math.max(
    total ?? sorted.reduce((sum, item) => sum + item.value, 0),
    topSum,
  );
  const otherValue = whole - topSum;
  const segments = [
    ...top.map((item, i) => ({ ...item, color: RAMPS[ramp][i] })),
    ...(otherValue > whole * 0.001
      ? [
          {
            label: t("components.chart.other"),
            value: otherValue,
            color: OTHER,
          },
        ]
      : []),
  ];

  if (whole <= 0) {
    return (
      <p className="text-xs text-neutral-500">{t("components.chart.noData")}</p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex w-full" style={{ height }}>
        {segments.map((segment) => (
          <div
            key={segment.label}
            title={`${segment.label} · ${formatValue(segment.value)} · ${pct(segment.value, whole)}`}
            style={{
              width: `${(segment.value / whole) * 100}%`,
              background: segment.color,
            }}
          />
        ))}
      </div>
      <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-neutral-600">
        {segments.map((segment) => (
          <li key={segment.label} className="flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 shrink-0"
              style={{ background: segment.color }}
            />
            <span>{segment.label}</span>
            <span className="font-mono tabular-nums text-neutral-900">
              {formatValue(segment.value)} · {pct(segment.value, whole)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};
