import { Link, useLocation } from "react-router-dom";
import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";
import { isPathActive } from "@/utils/isPathActive";
import { tw } from "@/utils/tw";

export type TabItem = {
  label: string;
  to: string;
  icon?: IconEnum;
  /** Shown in a small mono box after the label; hidden while undefined. */
  count?: number;
  /** Base path that marks the tab active (defaults to `to`). */
  matchPath?: string;
  /** Overrides the path match, e.g. for tabs that differ only by query. */
  active?: boolean;
};

type Props = {
  items: TabItem[];
  className?: string;
};

/** Route tabs with a 2px ink underline on the active one. */
export const Tabs = ({ items, className }: Props) => {
  const { pathname } = useLocation();

  return (
    <nav
      className={tw(
        "flex items-center gap-6 border-b border-neutral-200",
        className,
      )}
    >
      {items.map((item) => {
        const active =
          item.active ?? isPathActive(pathname, item.matchPath ?? item.to);
        return (
          <Link
            key={item.to}
            to={item.to}
            aria-current={active ? "page" : undefined}
            className={tw(
              "-mb-px flex items-center gap-2 border-b-2 py-2.5 text-sm outline-none transition-colors duration-ground focus-visible:ring-1 focus-visible:ring-neutral-900",
              active
                ? "border-neutral-900 font-medium text-neutral-900"
                : "border-transparent text-neutral-500 hover:text-neutral-900",
            )}
          >
            {item.icon && (
              <Icon icon={item.icon} className="h-4 w-4 shrink-0" />
            )}
            {item.label}
            {item.count !== undefined && (
              <span
                className={tw(
                  "inline-flex h-5 min-w-5 items-center justify-center border bg-neutral-100 px-1 font-mono text-[11px] font-medium leading-none",
                  active
                    ? "border-neutral-300 text-neutral-900"
                    : "border-neutral-200 text-neutral-500",
                )}
              >
                {item.count}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
};
