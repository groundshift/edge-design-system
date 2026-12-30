import type { ReactNode } from "react";
import { tw } from "@/utils/tw";

/** Bordered section on the detail page. */
export const InfoCard = ({
  title,
  action,
  children,
  className,
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) => (
  <section className={tw("border border-neutral-200 bg-white", className)}>
    <header className="flex h-10 items-center justify-between border-b border-neutral-200 px-4">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
        {title}
      </h3>
      {action}
    </header>
    <div className="p-4">{children}</div>
  </section>
);

/**
 * Label / value row inside an InfoCard. Short values sit side by side
 * with the label; `stacked` puts free text (descriptions, notes) under its
 * label, full width and left-aligned, keeping the user's line breaks.
 */
export const InfoRow = ({
  label,
  stacked = false,
  children,
}: {
  label: string;
  stacked?: boolean;
  children: ReactNode;
}) =>
  stacked ? (
    <div className="space-y-1 py-1.5">
      <dt className="text-xs text-neutral-500">{label}</dt>
      <dd className="whitespace-pre-line break-words text-sm leading-relaxed text-neutral-900">
        {children}
      </dd>
    </div>
  ) : (
    <div className="flex min-h-8 items-center justify-between gap-4 py-1">
      <dt className="shrink-0 text-xs text-neutral-500">{label}</dt>
      <dd className="flex min-w-0 items-center justify-end gap-1 text-right text-sm text-neutral-900">
        {children}
      </dd>
    </div>
  );
