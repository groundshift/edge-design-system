import { tw } from "@/utils/tw";
import { forwardRef, useId } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import type { IconEnum } from "@/components/Icon/viewModel";
import Icon from "@/components/Icon";

type Props = {
  label?: string;
  caption?: string;
  error?: string;
  icon?: IconEnum;
  size?: "default" | "large";
  /** Unit shown after the value, e.g. "kVAR". */
  suffix?: string;
  /** Control at the end of the field, e.g. PasswordField's Show / Hide. */
  trailing?: ReactNode;
  className?: {
    container?: string;
    label?: string;
    caption?: string;
    icon?: string;
    input?: string;
  };
  formRegister?: UseFormRegisterReturn;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "className" | "size">;

export const InputField = forwardRef<HTMLInputElement, Props>(
  (
    {
      label,
      caption,
      icon,
      error,
      size = "default",
      suffix,
      trailing,
      className,
      formRegister,
      ...props
    },
    ref,
  ) => {
    const id = useId();

    const disableScrollForNumber = (e: React.WheelEvent<HTMLInputElement>) => {
      if (e.target instanceof HTMLElement) e.target.blur();
    };

    return (
      <div className="space-y-1">
        {label && (
          <label
            htmlFor={id}
            className={tw(
              "block text-xs font-medium text-neutral-700",
              className?.label,
            )}
          >
            {label}
          </label>
        )}
        {caption && (
          <p
            className={tw(
              "text-left text-xs text-neutral-500",
              className?.caption,
            )}
          >
            {caption}
          </p>
        )}
        <div
          className={tw(
            "flex w-full items-center gap-2 border border-neutral-300 bg-white",
            size === "large" && "p-3",
            size === "default" && "h-[32px] px-3 py-1.5",
            "focus-within:border-neutral-900 focus-within:ring-1 focus-within:ring-neutral-900",
            "transition-colors duration-ground",
            error && "border-error-600 ring-1 ring-error-600",
            props.disabled && "cursor-not-allowed !bg-neutral-100",
            className?.container,
          )}
        >
          {icon && (
            <Icon
              icon={icon}
              className={tw("h-4 w-4 text-neutral-500", className?.icon)}
            />
          )}
          <input
            id={id}
            className={tw(
              "w-full text-sm text-neutral-900 outline-none placeholder:text-neutral-400",
              props.disabled && "cursor-not-allowed text-neutral-500",
              className?.input,
            )}
            onWheel={
              props.type === "number" ? disableScrollForNumber : undefined
            }
            ref={ref}
            {...props}
            {...formRegister}
          />
          {suffix && (
            <span className="shrink-0 border-l border-neutral-200 pl-2 font-mono text-xs font-medium text-neutral-500">
              {suffix}
            </span>
          )}
          {trailing}
        </div>
        {error && <p className="text-xs text-error-600">{error}</p>}
      </div>
    );
  },
);
InputField.displayName = "InputField";
