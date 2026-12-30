import type { ReactNode } from "react";
import Icon from "@/components/Icon";
import { tw } from "@/utils/tw";

type Props = {
  message: string;
  /** e.g. "Duplicate to edit" or "Open deployed plan". */
  action?: ReactNode;
  className?: string;
};

/**
 * The grey strip under a page header saying why the page can't be changed:
 * an archived plan, an active workflow, or a role without the permission.
 */
export const ReadOnlyBanner = ({ message, action, className }: Props) => (
  <div
    className={tw(
      "flex shrink-0 items-center justify-between gap-3 border-b border-neutral-200 bg-neutral-100 px-4 py-2 text-sm text-neutral-700",
      className,
    )}
  >
    <span className="flex items-center gap-2">
      <Icon icon="info-toast" className="h-4 w-4 shrink-0 text-neutral-500" />
      {message}
    </span>
    {action}
  </div>
);
