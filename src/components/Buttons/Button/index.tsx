import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";
import { Spinner } from "@/components/Spinner";
import { tw } from "@/utils/tw";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  leftIcon?: IconEnum;
  rightIcon?: IconEnum;
  variant?: "primary" | "tertiary" | "outline" | "danger" | "ghost";
  size?: "large" | "normal" | "small";
  disabled?: boolean;
  className?: string;
  iconClassName?: string;
  loading?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>;

const sizeClasses = {
  small: "h-[28px] px-3 py-2 text-xs font-medium",
  normal: "h-[32px] px-4 py-[6px] text-sm font-medium",
  large: "h-[44px] px-5 py-[10px] text-base font-medium",
} as const;

const gapClasses = {
  small: "gap-1",
  normal: "gap-[6px]",
  large: "gap-2",
} as const;

const variantClasses = {
  primary:
    "bg-neutral-900 text-white hover:bg-neutral-800 active:bg-neutral-700",
  tertiary:
    "bg-neutral-100 text-neutral-900 hover:bg-neutral-200 active:bg-neutral-300",
  outline:
    "bg-transparent text-neutral-900 ring-1 ring-inset ring-neutral-300 hover:ring-neutral-500 active:bg-neutral-100",
  danger:
    "bg-danger text-danger-ink hover:bg-danger-hover active:bg-danger-active",
  ghost:
    "bg-transparent text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 active:bg-neutral-200",
} as const;

const iconSizeClasses = {
  small: "h-[14px] w-[14px]",
  normal: "h-4 w-4",
  large: "h-5 w-5",
} as const;

const ButtonIcon = ({
  icon,
  size,
  iconClassName,
}: {
  icon: IconEnum;
  size: "large" | "normal" | "small";
  iconClassName?: string;
}) => (
  <span className={iconSizeClasses[size]}>
    <Icon icon={icon} className={tw(iconSizeClasses[size], iconClassName)} />
  </span>
);

export const Button = ({
  children,
  leftIcon,
  rightIcon,
  variant = "primary",
  size = "normal",
  disabled,
  className,
  iconClassName,
  loading,
  type = "button",
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={tw(
        "flex shrink-0 items-center justify-center transition-all duration-ground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-neutral-900",
        gapClasses[size],
        sizeClasses[size],
        variantClasses[variant],
        (disabled || loading) &&
          "cursor-not-allowed bg-neutral-100 text-neutral-500 ring-0 hover:bg-neutral-100 hover:text-neutral-500 active:bg-neutral-100",
        className,
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Spinner size={size === "large" ? 20 : 16} />
      ) : (
        <>
          {leftIcon && (
            <ButtonIcon
              icon={leftIcon}
              size={size}
              iconClassName={iconClassName}
            />
          )}
          {children}
          {rightIcon && (
            <ButtonIcon
              icon={rightIcon}
              size={size}
              iconClassName={iconClassName}
            />
          )}
        </>
      )}
    </button>
  );
};
