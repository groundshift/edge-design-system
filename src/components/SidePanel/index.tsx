import { tw } from "@/utils/tw";
import { useTranslation } from "react-i18next";
import * as Dialog from "@radix-ui/react-dialog";
import { isToastEvent } from "@/components/Toast/isToastEvent";
import { type KeyboardEventHandler, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  isOpen: boolean;
  onClose?: () => void;
  className?: string;
  title?: string;
  /** On the panel itself, so keys work wherever focus is inside it. */
  onKeyDown?: KeyboardEventHandler<HTMLDivElement>;
  /** Radix's hook; preventDefault() to stop focusing the first control. */
  onOpenAutoFocus?: (event: Event) => void;
};

/** Right-docked drawer for detail views (640px). */
export function SidePanel({
  isOpen,
  onClose,
  children,
  className,
  title,
  onKeyDown,
  onOpenAutoFocus,
}: Props) {
  const { t } = useTranslation();
  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        if (!open) onClose?.();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 flex justify-end bg-scrim/30 data-[state=closed]:animate-fadeOutFast data-[state=open]:animate-fadeInFast">
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={onKeyDown}
            onOpenAutoFocus={onOpenAutoFocus}
            onPointerDownOutside={(event) => {
              if (isToastEvent(event)) event.preventDefault();
            }}
            onFocusOutside={(event) => {
              if (isToastEvent(event)) event.preventDefault();
            }}
            className={tw(
              "z-50 flex h-full w-[640px] max-w-full shrink-0 flex-col overflow-y-auto border-l border-neutral-200 bg-white shadow-2xl focus:outline-none data-[state=closed]:animate-slideOutRight data-[state=open]:animate-slideInRight",
              className,
            )}
          >
            <Dialog.Title className="sr-only">
              {title ?? t("components.panel.title")}
            </Dialog.Title>
            {children}
          </Dialog.Content>
        </Dialog.Overlay>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
