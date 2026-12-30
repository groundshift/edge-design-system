import { tw } from "@/utils/tw";

type Props = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
};

export const Toggle = ({ checked, onChange, disabled }: Props) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    disabled={disabled}
    onClick={() => onChange(!checked)}
    className={tw(
      "relative flex h-5 w-9 shrink-0 items-center transition-colors duration-ground",
      checked ? "bg-neutral-900" : "bg-neutral-200",
      disabled && "cursor-not-allowed opacity-50",
    )}
  >
    <span
      className={tw(
        "h-3.5 w-3.5 transition-transform duration-ground",
        checked
          ? "translate-x-[18px] bg-white"
          : "translate-x-[3px] bg-white shadow-sm dark:bg-neutral-500",
      )}
    />
  </button>
);
