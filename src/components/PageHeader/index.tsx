import { tw } from "@/utils/tw";
import type { ReactNode } from "react";

type Props = {
  title: string;
  description?: string;
  actions?: ReactNode;
  borderedBottom?: boolean;
};

/** Page title row (the main app hand-rolls this; here it's shared). */
export const PageHeader = ({
  title,
  description,
  actions,
  borderedBottom = false,
}: Props) => (
  <div
    className={tw(
      "flex items-end justify-between gap-4 px-6 py-6",
      borderedBottom && "border-b border-neutral-200",
    )}
  >
    <div className="min-w-0 space-y-1">
      <h1 className="truncate font-display text-3xl font-normal text-neutral-900">
        {title}
      </h1>
      {description && <p className="text-sm text-neutral-500">{description}</p>}
    </div>
    {actions && (
      <div className="flex shrink-0 items-center gap-2">{actions}</div>
    )}
  </div>
);
