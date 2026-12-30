import { tw } from "@/utils/tw";
import { useTranslation } from "react-i18next";
import * as Dialog from "@radix-ui/react-dialog";
import { isToastEvent } from "@/components/Toast/isToastEvent";
import { type ReactNode } from "react";

type Props = {
  children: ReactNode;
  isOpen: boolean;
  onClose?: () => void;
  className?: string;
  /** Accessible title (visually hidden); render your own heading in children. */
  title?: string;
  /** Set when this dialog opens on top of another open dialog. */
  nested?: boolean;
};

export function BaseDialog({
  isOpen,
  onClose,
  children,
  className,
  title,
  nested,
}: Props) {
  const { t } = useTranslation();
  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose?.();
      }}
    >
      {/* z-scale: dialog 40/50, nested dialog 60/70, popups 80, tooltip 100 */}
      <Dialog.Portal>
        <Dialog.Overlay
          className={tw(
            "fixed inset-0 z-40 w-screen overflow-y-auto bg-scrim/30 data-[state=closed]:animate-fadeOutFast data-[state=open]:animate-fadeInFast",
            nested && "z-[60]",
          )}
        >
          <div className="flex min-h-full items-center justify-center p-4">
            <Dialog.Content
              aria-describedby={undefined}
              onPointerDownOutside={(event) => {
                if (isToastEvent(event)) event.preventDefault();
              }}
              onFocusOutside={(event) => {
                if (isToastEvent(event)) event.preventDefault();
              }}
              className={tw(
                "z-50 w-full max-w-[600px] space-y-4 border border-neutral-200 bg-white p-5 shadow-2xl focus:outline-none data-[state=closed]:animate-fadeOutFast data-[state=open]:animate-fadeInFast",
                nested && "z-[70]",
                className,
              )}
            >
              {children}
              {/* After the children: as the first child, this hidden title
                  made space-y-4 push the real first child down 16px. */}
              <Dialog.Title className="sr-only">
                {title ?? t("components.dialog.title")}
              </Dialog.Title>
            </Dialog.Content>
          </div>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
