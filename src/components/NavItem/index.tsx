import { Link } from "react-router-dom";
import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";
import { Tooltip } from "@/components/Tooltip";
import { RAIL_ITEM_SIZE } from "@/constants/shell";
import { tw } from "@/utils/tw";

type Props = {
  to: string;
  icon: IconEnum;
  label: string;
  active?: boolean;
  collapsed: boolean;
  /** Opens in a new tab; shows an outward arrow when expanded. */
  external?: boolean;
};

/**
 * Expanded: icon + label row with a 2px ink bar when active.
 * Collapsed: an exact 32px square (same as the medium Avatar), ink when
 * active, with the label in a tooltip.
 */
export const NavItem = ({
  to,
  icon,
  label,
  active = false,
  collapsed,
  external = false,
}: Props) => {
  const link = (
    <Link
      to={to}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={collapsed ? label : undefined}
      aria-current={active ? "page" : undefined}
      className={tw(
        "flex shrink-0 items-center text-sm outline-none transition-colors duration-ground focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-neutral-900",
        collapsed
          ? tw(
              RAIL_ITEM_SIZE,
              "justify-center",
              active
                ? "bg-neutral-900 text-white"
                : "text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900",
            )
          : tw(
              "h-8 w-full gap-2.5 border-l-2 px-2",
              active
                ? "border-neutral-900 bg-neutral-100 font-medium text-neutral-900"
                : "border-transparent text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900",
            ),
      )}
    >
      <Icon icon={icon} className="h-4 w-4 shrink-0" />
      {!collapsed && (
        <>
          <span className="flex-1 truncate">{label}</span>
          {external && (
            <Icon
              icon="arrow-outward"
              aria-hidden
              className="h-3.5 w-3.5 shrink-0 text-neutral-400"
            />
          )}
        </>
      )}
    </Link>
  );

  return collapsed ? (
    <Tooltip content={label} side="right">
      {link}
    </Tooltip>
  ) : (
    link
  );
};
