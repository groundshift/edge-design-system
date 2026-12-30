import type { ComponentProps, ReactNode } from "react";
import { DeltaBadge } from "@/components/DeltaBadge";
import { Skeleton } from "@/components/Skeleton";
import { tw } from "@/utils/tw";

type Props = {
  label: ReactNode;
  value: string;
  unit?: string;
  delta?: ComponentProps<typeof DeltaBadge>;
  /** Small text after the delta, e.g. "vs previous 30 days". */
  caption?: ReactNode;
  loading?: boolean;
  /** Extra content under the value (e.g. a progress meter). */
  children?: ReactNode;
  className?: string;
};

/** Executive number: a label, a big value, and how it changed. */
export const KpiTile = ({
  label,
  value,
  unit,
  delta,
  caption,
  loading = false,
  children,
  className,
}: Props) => (
  <div className={tw("min-w-0 px-5 py-4", className)}>
    <div className="flex items-baseline justify-between gap-2 text-xs text-neutral-500">
      {label}
    </div>
    <p
      className={tw(
        "mt-1.5 truncate font-display text-[34px] font-normal tabular-nums leading-tight",
        loading ? "text-neutral-300" : "text-neutral-900",
      )}
    >
      {loading ? "—" : value}
      {unit && !loading && (
        <span className="ml-1 font-sans text-[15px] text-neutral-500">
          {unit}
        </span>
      )}
    </p>
    {children}
    <div className="mt-2 flex min-h-[22px] flex-wrap items-center gap-2">
      {loading ? (
        <Skeleton className="h-[22px] w-20" />
      ) : (
        <>
          {delta && <DeltaBadge {...delta} />}
          {caption && (
            <span className="text-xs text-neutral-500">{caption}</span>
          )}
        </>
      )}
    </div>
  </div>
);
