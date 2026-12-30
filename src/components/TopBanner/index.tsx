import type { ReactNode } from "react";
import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";

type Props = {
  children: ReactNode;
  icon?: IconEnum;
  /** The bar's one button. There's no close: the action is how it goes away. */
  action?: { label: string; onClick: () => void };
};

/**
 * Full-width ink bar above the whole app (e.g. "a new version is
 * available"). It sits in the page flow, so the app below shrinks instead
 * of being covered. Announced once by screen readers.
 */
export const TopBanner = ({ children, icon = "info-toast", action }: Props) => (
  <div
    role="status"
    className="flex min-h-10 shrink-0 items-center justify-center gap-3 bg-neutral-900 px-4 py-1.5 text-[13px] text-white"
  >
    <Icon icon={icon} className="h-4 w-4 shrink-0 text-neutral-400" />
    <span className="min-w-0 break-words">{children}</span>
    {action && (
      <button
        type="button"
        onClick={action.onClick}
        className="flex h-[26px] shrink-0 items-center whitespace-nowrap bg-white px-2.5 text-xs font-medium text-neutral-900 transition-colors duration-ground hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-white focus-visible:ring-offset-1 focus-visible:ring-offset-neutral-900"
      >
        {action.label}
      </button>
    )}
  </div>
);
