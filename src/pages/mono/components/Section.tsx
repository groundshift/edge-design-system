import type { ReactNode } from "react";
import { tw } from "@/utils/tw";

type SectionProps = {
  id: string;
  title: string;
  /** Props this section exercises, shown as a mono caption. */
  props?: string;
  children: ReactNode;
};

/** One gallery section: a titled, bordered frame with an anchor id. */
export const Section = ({ id, title, props, children }: SectionProps) => (
  <section id={id} className="scroll-mt-6 border border-neutral-200 bg-white">
    <header className="flex flex-wrap items-baseline justify-between gap-2 border-b border-neutral-200 px-6 py-4">
      <h2 className="font-display text-2xl font-normal text-neutral-900">
        {title}
      </h2>
      {props && (
        <code className="font-mono text-xxs text-neutral-500">{props}</code>
      )}
    </header>
    <div className="space-y-8 p-6">{children}</div>
  </section>
);

/** A labelled group of specimens inside a section. */
export const Group = ({
  title,
  note,
  children,
  className,
}: {
  title: string;
  note?: string;
  children: ReactNode;
  className?: string;
}) => (
  <div className="space-y-3">
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
        {title}
      </h3>
      {note && <p className="text-xs text-neutral-400">{note}</p>}
    </div>
    <div className={tw("flex flex-wrap items-start gap-6", className)}>
      {children}
    </div>
  </div>
);

/** One component instance with a mono caption naming its props. */
export const Specimen = ({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) => (
  <div className={tw("flex max-w-full flex-col items-start gap-2", className)}>
    {children}
    <code className="font-mono text-xxs text-neutral-400">{label}</code>
  </div>
);
