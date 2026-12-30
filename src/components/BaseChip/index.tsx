import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";
import { tw } from "@/utils/tw";

export type BaseChipProps = {
  text: string;
  theme: "default" | "faded" | "strong" | "success" | "warning" | "error";
  icon: IconEnum;
  borderless?: boolean;
};

const squareVariant: Record<BaseChipProps["theme"], string> = {
  default: "bg-neutral-100 text-neutral-600",
  faded: "bg-neutral-100 text-neutral-500",
  success: "bg-success-50 text-success-700",
  warning: "bg-warning-50 text-warning-700",
  strong: "bg-neutral-200 text-neutral-900",
  error: "bg-error-50 text-error-700",
};

const textVariant: Record<BaseChipProps["theme"], string> = {
  default: "text-neutral-900",
  faded: "text-neutral-500",
  success: "text-success-700",
  warning: "text-warning-700",
  strong: "text-neutral-900",
  error: "text-error-700",
};

export const BaseChip = ({
  text,
  theme,
  icon,
  borderless = false,
}: BaseChipProps) => (
  <div
    className={tw(
      "flex h-7 w-fit items-center gap-[6px] bg-white pl-1 pr-[6px]",
      !borderless && "ring-1 ring-neutral-200",
    )}
  >
    <div
      className={tw(
        "flex h-5 w-5 items-center justify-center",
        squareVariant[theme],
      )}
    >
      <Icon icon={icon} className="h-3 w-3 shrink-0" />
    </div>
    <span className={tw("select-none text-xs font-medium", textVariant[theme])}>
      {text}
    </span>
  </div>
);
