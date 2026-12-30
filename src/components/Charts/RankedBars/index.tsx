import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { OTHER, RAMPS, type Ramp } from "../dataViz";
import { intlLocale } from "@/i18n/format";

export type RankedItem = {
  label: string;
  value: number;
  /** Share of the whole in percent (0–100), shown after the value. */
  share?: number;
  /** Makes the label a link (e.g. to the item's detail). */
  href?: string;
};

type Props = {
  title?: string;
  items: RankedItem[];
  ramp: Ramp;
  /** Items past this rank are summed into a grey "Other" bar. */
  maxItems?: number;
  formatValue?: (value: number) => string;
  /** Drop the frame and title (when the bars sit inside a card). */
  bare?: boolean;
};

const defaultFormat = (n: number) =>
  n.toLocaleString(intlLocale(), { maximumFractionDigits: 1 });

/**
 * Horizontal ranked bars: darkest = #1. Hue says the metric (money /
 * carbon), lightness says the rank. Square bars, labels inline, no legend.
 */
export const RankedBars = ({
  title,
  items,
  ramp,
  maxItems = 5,
  formatValue = defaultFormat,
  bare = false,
}: Props) => {
  const { t } = useTranslation();
  const sorted = [...items].sort((a, b) => b.value - a.value);
  const top = sorted.slice(0, maxItems);
  const rest = sorted.slice(maxItems);
  const rows = [
    ...top.map((item, i) => ({ ...item, color: RAMPS[ramp][i] })),
    ...(rest.length
      ? [
          {
            label: t("components.chart.otherCount", { count: rest.length }),
            value: rest.reduce((sum, item) => sum + item.value, 0),
            share: rest.every((item) => item.share !== undefined)
              ? rest.reduce((sum, item) => sum + (item.share ?? 0), 0)
              : undefined,
            href: undefined,
            color: OTHER,
          },
        ]
      : []),
  ];
  const max = Math.max(...rows.map((r) => r.value), 1);

  const list = (
    <ol className={bare ? "space-y-3" : "space-y-3 p-4"}>
      {rows.map((row, i) => (
        <li key={row.label} className="space-y-1">
          <div className="flex items-baseline justify-between gap-3 text-xs">
            <span className="flex min-w-0 items-baseline gap-2 text-neutral-700">
              <span className="w-3 font-mono text-neutral-400">
                {i < top.length ? i + 1 : "–"}
              </span>
              {row.href ? (
                <Link
                  to={row.href}
                  className="truncate font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-[3px] hover:decoration-neutral-900"
                >
                  {row.label}
                </Link>
              ) : (
                <span className="truncate">{row.label}</span>
              )}
            </span>
            <span className="shrink-0 font-mono tabular-nums text-neutral-900">
              {formatValue(row.value)}
              {row.share !== undefined && (
                <span className="ml-1.5 text-neutral-500">
                  {Math.round(row.share)}%
                </span>
              )}
            </span>
          </div>
          <div className="h-2 w-full bg-neutral-100">
            <div
              className="h-full"
              style={{
                width: `${(row.value / max) * 100}%`,
                background: row.color,
              }}
            />
          </div>
        </li>
      ))}
    </ol>
  );

  if (bare) return list;

  return (
    <section className="border border-neutral-200 bg-white">
      {title && (
        <header className="border-b border-neutral-200 px-4 py-2">
          <h3 className="font-mono text-xs font-medium text-neutral-900">
            {title}
          </h3>
        </header>
      )}
      {list}
    </section>
  );
};
