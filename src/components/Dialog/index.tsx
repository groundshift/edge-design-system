import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { IconButton } from "@/components/Buttons/IconButton";
import { tw } from "@/utils/tw";

/** Title row for a BaseDialog: title, optional subtitle, optional close X. */
export const DialogHeader = ({
  title,
  description,
  onClose,
}: {
  title: ReactNode;
  description?: ReactNode;
  onClose?: () => void;
}) => {
  const { t } = useTranslation();
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0 space-y-0.5">
        <h2 className="text-lg font-medium text-neutral-900">{title}</h2>
        {description && (
          <p className="text-sm text-neutral-500">{description}</p>
        )}
      </div>
      {onClose && (
        <IconButton
          icon="close"
          onClick={onClose}
          aria-label={t("a11y.close")}
        />
      )}
    </div>
  );
};

/**
 * Action row for a BaseDialog: bleeds to the dialog's p-5 edges with a
 * hairline and a neutral-50 band; buttons sit on the right. The negative
 * margins are !important because a parent `space-y-*` (BaseDialog, forms)
 * resets margin-bottom to 0 with a more specific selector.
 */
export const DialogFooter = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => (
  <div
    className={tw(
      "!-mx-5 !-mb-5 flex items-center justify-end gap-2 border-t border-neutral-200 bg-neutral-50 px-5 py-3.5",
      className,
    )}
  >
    {children}
  </div>
);
