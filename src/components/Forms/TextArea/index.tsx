import { tw } from "@/utils/tw";
import { forwardRef, useId } from "react";
import type { TextareaHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

type Props = {
  label?: string;
  caption?: string;
  error?: string;
  /** Monospace, for JSON and other code. */
  mono?: boolean;
  className?: { label?: string; caption?: string; input?: string };
  formRegister?: UseFormRegisterReturn;
} & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className">;

export const TextArea = forwardRef<HTMLTextAreaElement, Props>(
  (
    {
      label,
      caption,
      error,
      mono,
      className,
      formRegister,
      rows = 4,
      ...props
    },
    ref,
  ) => {
    const id = useId();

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
        <textarea
          id={id}
          rows={rows}
          ref={ref}
          className={tw(
            "block w-full resize-y border border-solid border-neutral-300 bg-white px-3 py-2 text-sm text-neutral-900 outline-none transition-colors duration-ground placeholder:text-neutral-400",
            "focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900",
            mono && "font-mono text-xs leading-5",
            error && "border-error-600 ring-1 ring-error-600",
            props.disabled &&
              "cursor-not-allowed bg-neutral-100 text-neutral-500",
            className?.input,
          )}
          {...props}
          {...formRegister}
        />
        {error && <p className="text-xs text-error-600">{error}</p>}
      </div>
    );
  },
);
TextArea.displayName = "TextArea";
