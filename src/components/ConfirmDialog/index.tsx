import { useEffect, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { BaseDialog } from "@/components/BaseDialog";
import { Button } from "@/components/Buttons/Button";
import { DialogFooter } from "@/components/Dialog";
import { InputField } from "@/components/Forms/InputField";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: ReactNode;
  /** What will happen, one line each. */
  consequences?: string[];
  confirmLabel: string;
  /** When set, the user must type this exact text to enable the button. */
  confirmText?: string;
  danger?: boolean;
  loading?: boolean;
  /** Set when opened on top of another dialog or side panel. */
  nested?: boolean;
};

/** Confirmation for destructive or irreversible admin actions. */
export const ConfirmDialog = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  consequences,
  confirmLabel,
  confirmText,
  danger = false,
  loading = false,
  nested = false,
}: Props) => {
  const { t } = useTranslation();
  const [typed, setTyped] = useState("");

  useEffect(() => {
    if (isOpen) setTyped("");
  }, [isOpen]);

  const matches = !confirmText || typed.trim() === confirmText;

  return (
    <BaseDialog
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      className="max-w-[520px]"
      nested={nested}
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (matches && !loading) onConfirm();
        }}
      >
        <div className="space-y-1">
          <h2 className="text-lg font-medium text-neutral-900">{title}</h2>
          {description && (
            <div className="text-sm text-neutral-500">{description}</div>
          )}
        </div>

        {consequences && consequences.length > 0 && (
          <ul className="space-y-1 border border-neutral-200 bg-neutral-50 p-3 text-xs text-neutral-600">
            {consequences.map((line) => (
              <li key={line} className="flex gap-2">
                <span
                  className={danger ? "text-error-700" : "text-neutral-500"}
                >
                  •
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}

        {confirmText && (
          <InputField
            label={t("components.confirm.typeToConfirm", { text: confirmText })}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            autoFocus
            autoComplete="off"
            spellCheck={false}
            className={{ input: "font-mono" }}
          />
        )}

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            {t("actions.cancel")}
          </Button>
          <Button
            type="submit"
            variant={danger ? "danger" : "primary"}
            disabled={!matches}
            loading={loading}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </form>
    </BaseDialog>
  );
};
