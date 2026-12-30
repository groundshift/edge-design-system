import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { IconButton } from "@/components/Buttons/IconButton";
import { Tooltip } from "@/components/Tooltip";

type Props = {
  title: ReactNode;
  onBack?: () => void;
  backLabel?: string;
  /** Next to the title, e.g. a status badge. */
  meta?: ReactNode;
  actions?: ReactNode;
};

/**
 * Header for full-screen pages outside MainLayout (chat conversation, action
 * plan, workflow editor): back, title, actions. Same 48px height and border
 * as the shell's TopBar.
 */
export const FocusHeader = ({
  title,
  onBack,
  backLabel,
  meta,
  actions,
}: Props) => {
  const { t } = useTranslation();
  const back = backLabel ?? t("actions.back");
  return (
    <header className="flex h-12 shrink-0 items-center justify-between gap-4 border-b border-neutral-200 bg-white px-3">
      <div className="flex min-w-0 items-center gap-2">
        {onBack && (
          <Tooltip content={back} side="bottom">
            <IconButton icon="arrow-back" onClick={onBack} aria-label={back} />
          </Tooltip>
        )}
        <h1 className="truncate text-sm font-medium text-neutral-900">
          {title}
        </h1>
        {meta}
      </div>
      {actions && (
        <div className="flex shrink-0 items-center gap-2">{actions}</div>
      )}
    </header>
  );
};
