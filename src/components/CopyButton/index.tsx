import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { IconButton } from "@/components/Buttons/IconButton";
import { Tooltip } from "@/components/Tooltip";

type Props = {
  value: string;
  label?: string;
  className?: string;
  /** Called after the value is on the clipboard. */
  onCopied?: () => void;
};

/** Copies an id / code / key to the clipboard with a short confirmation. */
export const CopyButton = ({ value, label, className, onCopied }: Props) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <Tooltip
      content={
        copied
          ? t("components.copy.copied")
          : (label ?? t("components.copy.copy"))
      }
    >
      <IconButton
        icon={copied ? "check" : "copy"}
        className={className}
        iconClassName={copied ? "text-success-700" : undefined}
        onClick={(e) => {
          e.stopPropagation();
          void navigator.clipboard.writeText(value).then(() => {
            setCopied(true);
            onCopied?.();
          });
        }}
      />
    </Tooltip>
  );
};
