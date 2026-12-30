import { forwardRef, useState, type ComponentProps } from "react";
import { useTranslation } from "react-i18next";
import { InputField } from "@/components/Forms/InputField";

type Props = Omit<ComponentProps<typeof InputField>, "type" | "trailing"> & {
  /** Controlled reveal, e.g. so "Password" and "Confirm password" share it. */
  revealed?: boolean;
  onRevealedChange?: (revealed: boolean) => void;
};

/**
 * InputField for passwords with a mono "Show" / "Hide" toggle inside the
 * field (the icon set has no eye icon).
 */
export const PasswordField = forwardRef<HTMLInputElement, Props>(
  ({ revealed: controlled, onRevealedChange, ...props }, ref) => {
    const { t } = useTranslation();
    const [own, setOwn] = useState(false);
    const revealed = controlled ?? own;
    const toggle = () => {
      const next = !revealed;
      if (controlled === undefined) setOwn(next);
      onRevealedChange?.(next);
    };

    return (
      <InputField
        ref={ref}
        {...props}
        type={revealed ? "text" : "password"}
        trailing={
          <button
            type="button"
            onClick={toggle}
            aria-pressed={revealed}
            aria-label={
              revealed
                ? t("components.password.hideLabel")
                : t("components.password.showLabel")
            }
            disabled={props.disabled}
            className="shrink-0 border-l border-neutral-200 pl-2 font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-500 outline-none hover:text-neutral-900 focus-visible:text-neutral-900 focus-visible:underline"
          >
            {revealed
              ? t("components.password.hide")
              : t("components.password.show")}
          </button>
        }
      />
    );
  },
);
PasswordField.displayName = "PasswordField";
