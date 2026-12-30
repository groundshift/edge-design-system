import { RAIL_ITEM_SIZE } from "@/constants/shell";
import { tw } from "@/utils/tw";

type Size = "small" | "medium" | "large";

type Props = {
  fullName: string;
  imgUrl?: string;
  size?: Size;
  variant?: "default" | "ink";
  className?: string;
};

const sizeMap: Record<Size, string> = {
  small: "h-6 w-6 text-[10px]",
  // Same as a collapsed-rail item, so the rail stays one column.
  medium: `${RAIL_ITEM_SIZE} text-xs`,
  large: "h-10 w-10 text-sm",
};

const variantMap = {
  default: "border border-neutral-200 bg-neutral-100 text-neutral-900",
  ink: "border border-neutral-900 bg-neutral-900 text-white",
} as const;

const getInitials = (fullName: string) =>
  fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? "")
    .join("")
    .toUpperCase();

/**
 * Circle avatar: the one deliberate exception to Edge Mono's zero radius
 * (`data-round`, see index.css). Initials from the first two words.
 */
export const Avatar = ({
  fullName,
  imgUrl,
  size = "medium",
  variant = "default",
  className,
}: Props) => (
  <span
    data-round
    aria-label={fullName}
    className={tw(
      "inline-flex shrink-0 select-none items-center justify-center overflow-hidden font-medium",
      sizeMap[size],
      variantMap[variant],
      className,
    )}
  >
    {imgUrl ? (
      <img src={imgUrl} alt="" className="h-full w-full object-cover" />
    ) : (
      getInitials(fullName)
    )}
  </span>
);
