import { format, parseISO } from "date-fns";
import { useTranslation } from "react-i18next";
import type { ReactNode } from "react";
import { DatePicker } from "@/components/DatePicker";
import Icon from "@/components/Icon";
import { tw } from "@/utils/tw";

export type RangeValue = { preset: string } | { from: string; to: string };

export type RangePreset = { value: string; label: string };

type Props = {
  presets: RangePreset[];
  value: RangeValue;
  onChange: (value: RangeValue) => void;
  /** The dates the current value resolves to, used to seed Custom. */
  resolved: { from: Date; to: Date };
  /** Mono caption under the control, e.g. "Sep 16 – Oct 15, 2026 · 30d". */
  caption?: ReactNode;
};

const DAY = "yyyy-MM-dd";
const segmentClass =
  "flex h-6 min-w-[40px] items-center justify-center gap-1 px-2 text-xs transition-colors duration-ground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-900";

/**
 * Date range control: a "Custom" button left of the preset segments; when
 * Custom is on, two date pickers sit inline to its left (no future dates,
 * end never before start). Values are yyyy-MM-dd strings so
 * they can live in the URL.
 */
export const RangePicker = ({
  presets,
  value,
  onChange,
  resolved,
  caption,
}: Props) => {
  const { t } = useTranslation();
  const isCustom = "from" in value;
  const today = new Date();
  const from = isCustom ? parseISO(value.from) : resolved.from;
  const to = isCustom ? parseISO(value.to) : resolved.to;

  const segment = (active: boolean) =>
    tw(
      segmentClass,
      active
        ? "bg-neutral-200 font-medium text-neutral-900"
        : "text-neutral-500 hover:text-neutral-900",
    );

  return (
    <div className="flex flex-col items-end gap-1.5">
      <div
        role="radiogroup"
        aria-label={t("components.range.label")}
        className="flex flex-wrap items-center justify-end gap-2"
      >
        {isCustom && (
          <div className="flex items-center gap-2">
            <DatePicker
              icon="calendar"
              placeholder={t("components.range.start")}
              value={from}
              disabled={[{ after: to }, { after: today }]}
              onChange={(date) =>
                date && onChange({ from: format(date, DAY), to: value.to })
              }
            />
            <Icon
              icon="arrow-forward"
              aria-hidden
              className="h-3.5 w-3.5 shrink-0 text-neutral-400"
            />
            <DatePicker
              icon="calendar"
              placeholder={t("components.range.end")}
              value={to}
              disabled={[{ before: from }, { after: today }]}
              onChange={(date) =>
                date && onChange({ from: value.from, to: format(date, DAY) })
              }
            />
          </div>
        )}

        <div className="inline-flex items-center border border-neutral-200 bg-white p-1">
          <button
            type="button"
            role="radio"
            aria-checked={isCustom}
            onClick={() =>
              !isCustom &&
              onChange({ from: format(from, DAY), to: format(to, DAY) })
            }
            className={segment(isCustom)}
          >
            <Icon icon="calendar" className="h-3.5 w-3.5" />
            {t("components.range.custom")}
          </button>
        </div>

        <div className="inline-flex items-center gap-1 border border-neutral-200 bg-white p-1">
          {presets.map((preset) => {
            const active = !isCustom && value.preset === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => onChange({ preset: preset.value })}
                className={segment(active)}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {caption && (
        <span className="font-mono text-[11px] text-neutral-500">
          {caption}
        </span>
      )}
    </div>
  );
};
