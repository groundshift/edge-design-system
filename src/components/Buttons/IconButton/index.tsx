import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";
import { tw } from "@/utils/tw";
import type { ButtonHTMLAttributes } from "react";

type Props = {
  icon: IconEnum;
  className?: string;
  iconClassName?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

/** Square icon-only button (the main app's CircularButton, squared). */
export const IconButton = ({
  icon,
  className,
  iconClassName,
  disabled,
  ...props
}: Props) => (
  <button
    type="button"
    disabled={disabled}
    className={tw(
      "flex h-7 w-7 shrink-0 items-center justify-center text-neutral-500 outline-none transition-all duration-ground hover:bg-neutral-100 hover:text-neutral-900 focus-visible:ring-1 focus-visible:ring-neutral-900 active:bg-neutral-200",
      disabled &&
        "cursor-not-allowed text-neutral-400 hover:bg-transparent hover:text-neutral-400",
      className,
    )}
    {...props}
  >
    <Icon icon={icon} className={tw("h-4 w-4 shrink-0", iconClassName)} />
  </button>
);
