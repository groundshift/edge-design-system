import { useTranslation } from "react-i18next";
import {
  CartesianGrid,
  Line,
  LineChart as ReLineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatDate } from "@/i18n/format";
import { Skeleton } from "@/components/Skeleton";
import { themeColor } from "@/theme/themeColor";
import { AXIS, GRID, INK, RAMPS, type Ramp } from "../dataViz";

export type LineSeries = {
  key: string;
  label: string;
  /** Draw dashed (e.g. a projection next to the actual). */
  dashed?: boolean;
};

export type LinePoint = { t: number } & Record<string, number | null>;

type Props = {
  title: string;
  series: LineSeries[];
  /** Oldest first. `null` breaks the line instead of bridging the gap. */
  data: LinePoint[];
  /** Colours 2+ series by rank; a single series is always ink. */
  ramp?: Ramp;
  /** "boolean" series are 0..1 step lines, read as share of time true. */
  kind?: "number" | "boolean";
  loading?: boolean;
  height?: number;
  /** Long ranges label the x axis by day instead of time. */
  longRange?: boolean;
  /** Explicit colour per series (overrides `ramp` and the single-ink rule). */
  colors?: string[];
  /** Formats values in the header stats and tooltip. */
  formatValue?: (value: number) => string;
  /** Formats y-axis ticks (defaults to `formatValue`). */
  formatAxis?: (value: number) => string;
  /** Formats x ticks and the tooltip date (default: day or time, then
   * day + time, in the current language via `formatDate`). */
  formatTick?: (date: Date) => string;
  formatTooltipDate?: (date: Date) => string;
  /** Drop the outer border (when the chart sits inside a card). */
  bare?: boolean;
};

const fmtNumber = (n: number) =>
  Math.abs(n) >= 100 ? n.toFixed(1) : n.toFixed(2);
const fmtShare = (n: number) => `${Math.round(n * 100)}%`;

/**
 * Edge Mono line chart, generalised from the console's telemetry FieldChart:
 * horizontal grid only, 11px axes, 1.5px straight lines without animation,
 * a dashed crosshair and an inverted mono tooltip. Colour appears only in
 * the lines (and the tooltip / legend swatches).
 */
export const LineChart = ({
  title,
  series,
  data,
  ramp = "money",
  kind = "number",
  loading,
  height = 180,
  longRange,
  colors,
  formatValue,
  formatAxis,
  formatTick,
  formatTooltipDate = (date) => formatDate(date, "dayTime"),
  bare = false,
}: Props) => {
  const { t } = useTranslation();
  const isFlag = kind === "boolean";
  const fmt = formatValue ?? (isFlag ? fmtShare : fmtNumber);
  const fmtAxis = formatAxis ?? fmt;
  const single = series.length === 1;
  const colorOf = (i: number) =>
    colors?.[i] ?? (single ? INK : (RAMPS[ramp][i] ?? INK));
  const tick = (t: number) =>
    formatTick
      ? formatTick(new Date(t))
      : formatDate(t, longRange ? "day" : "time");

  const firstValues = data
    .map((p) => p[series[0]?.key])
    .filter((y): y is number => typeof y === "number");
  const stats: [string, number | undefined][] = [
    [t("components.chart.latest"), firstValues[firstValues.length - 1]],
    [
      t("components.chart.min"),
      firstValues.length ? Math.min(...firstValues) : undefined,
    ],
    [
      t("components.chart.max"),
      firstValues.length ? Math.max(...firstValues) : undefined,
    ],
  ];
  const isEmpty = !loading && firstValues.length === 0;

  return (
    <section
      className={bare ? "bg-white" : "border border-neutral-200 bg-white"}
    >
      <header
        className={
          bare
            ? "flex flex-wrap items-baseline justify-between gap-3 pb-2"
            : "flex flex-wrap items-baseline justify-between gap-3 border-b border-neutral-200 px-4 py-2"
        }
      >
        <h3 className="font-mono text-xs font-medium text-neutral-900">
          {title}
          {isFlag && (
            <span className="ml-2 font-sans font-normal text-neutral-500">
              {t("components.chart.shareOfTimeTrue")}
            </span>
          )}
        </h3>
        {single ? (
          <dl className="flex items-baseline gap-4 text-xs">
            {stats.map(([label, value]) => (
              <div key={label} className="flex items-baseline gap-1">
                <dt className="text-neutral-500">{label}</dt>
                <dd className="font-mono tabular-nums text-neutral-900">
                  {value === undefined ? "—" : fmt(value)}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <ul className="flex flex-wrap items-center gap-3 text-xs text-neutral-600">
            {series.map((s, i) => (
              <li key={s.key} className="flex items-center gap-1.5">
                <span
                  className="inline-block h-0 w-3 border-t-2"
                  style={{
                    borderColor: colorOf(i),
                    borderTopStyle: s.dashed ? "dashed" : "solid",
                  }}
                />
                {s.label}
              </li>
            ))}
          </ul>
        )}
      </header>
      <div className={bare ? "py-2" : "px-2 py-3"} style={{ height }}>
        {loading ? (
          <Skeleton className="h-full w-full" />
        ) : isEmpty ? (
          <p className="flex h-full items-center justify-center text-xs text-neutral-500">
            {t("components.chart.noReadings")}
          </p>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <ReLineChart
              data={data}
              margin={{ top: 4, right: 12, bottom: 0, left: 0 }}
            >
              <CartesianGrid stroke={GRID} vertical={false} />
              <XAxis
                dataKey="t"
                type="number"
                scale="time"
                domain={["dataMin", "dataMax"]}
                tickFormatter={tick}
                tick={{ fill: AXIS, fontSize: 11 }}
                stroke={GRID}
                minTickGap={40}
              />
              <YAxis
                width={56}
                domain={isFlag ? [0, 1] : ["auto", "auto"]}
                ticks={isFlag ? [0, 0.5, 1] : undefined}
                tickFormatter={(n: number) => fmtAxis(n)}
                tick={{ fill: AXIS, fontSize: 11 }}
                stroke={GRID}
              />
              <Tooltip
                cursor={{ stroke: AXIS, strokeDasharray: "3 3" }}
                isAnimationActive={false}
                content={({ active, payload, label }) => {
                  if (!active || !payload?.length) return null;
                  return (
                    <div className="border border-neutral-900 bg-neutral-900 px-2 py-1 text-xxs text-white shadow-lg">
                      <p className="font-mono">
                        {formatTooltipDate(new Date(Number(label)))}
                      </p>
                      {payload.map((p) =>
                        typeof p.value === "number" ? (
                          <p
                            key={String(p.dataKey)}
                            className="flex items-center gap-1.5 font-mono tabular-nums"
                          >
                            {!single && (
                              <span
                                className="inline-block h-2 w-2"
                                style={{ background: p.color }}
                              />
                            )}
                            {fmt(p.value)}
                            {!single && (
                              <span className="text-neutral-400">{p.name}</span>
                            )}
                          </p>
                        ) : null,
                      )}
                    </div>
                  );
                }}
              />
              {series.map((s, i) => (
                <Line
                  key={s.key}
                  type={isFlag ? "stepAfter" : "linear"}
                  dataKey={s.key}
                  name={s.label}
                  stroke={colorOf(i)}
                  strokeWidth={1.5}
                  strokeDasharray={s.dashed ? "4 3" : undefined}
                  dot={false}
                  activeDot={{
                    r: 3,
                    fill: colorOf(i),
                    stroke: themeColor("white"),
                  }}
                  connectNulls={false}
                  isAnimationActive={false}
                />
              ))}
            </ReLineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
};
