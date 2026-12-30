import type { ReactNode } from "react";
import Icon from "@/components/Icon";
import { tw } from "@/utils/tw";

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: ReactNode;
  disabled?: boolean;
  className?: string;
};

/**
 * Square checkbox (the main app's RowCheckbox, restyled light). A button,
 * not an <input>: index.css strips `appearance` from every input, so a
 * native checkbox would render as nothing. The label toggles it too.
 */
export const Checkbox = ({
  checked,
  onChange,
  label,
  disabled,
  className,
}: Props) => (
  <button
    type="button"
    role="checkbox"
    aria-checked={checked}
    disabled={disabled}
    onClick={() => onChange(!checked)}
    className={tw(
      "group inline-flex items-center gap-2 text-left text-sm text-neutral-700 outline-none disabled:cursor-not-allowed disabled:text-neutral-400",
      className,
    )}
  >
    <span
      className={tw(
        "flex h-4 w-4 shrink-0 items-center justify-center transition-colors duration-ground group-focus-visible:ring-2 group-focus-visible:ring-neutral-900 group-focus-visible:ring-offset-1",
        checked
          ? "border border-neutral-900 bg-neutral-900"
          : "border border-neutral-400 bg-white group-hover:border-neutral-900",
      )}
    >
      {checked && <Icon icon="check" className="h-2.5 w-2.5 text-white" />}
    </span>
    {label}
  </button>
);
