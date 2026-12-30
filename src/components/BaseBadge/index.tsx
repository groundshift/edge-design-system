import { tw } from "@/utils/tw";
import { BADGE_VARIANT_CLASS, type BadgeVariant } from "./variants";

export type { BadgeVariant };

export type BaseBadgeProps = {
  text: string;
  variant: BadgeVariant;
  className?: string;
};

export const BaseBadge = ({ text, variant, className }: BaseBadgeProps) => (
  <div
    className={tw(
      "flex h-6 w-fit items-center border px-2",
      BADGE_VARIANT_CLASS[variant],
      className,
    )}
  >
    <span className="select-none whitespace-nowrap text-xs font-medium">
      {text}
    </span>
  </div>
);
