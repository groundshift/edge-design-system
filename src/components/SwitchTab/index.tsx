import { Fragment } from "react";
import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";
import { Tooltip } from "@/components/Tooltip";
import { tw } from "@/utils/tw";

export type SwitchTabOption = {
  value: string;
  /** The text, and the accessible name when there's an icon. */
  label: string;
  /** Shown instead of the text; `label` then names the button for assistive tech. */
  icon?: IconEnum;
  /** A hover / focus hint, e.g. the word for an icon-only option. */
  tooltip?: string;
};

type Props = {
  options: SwitchTabOption[];
  value: string;
  onChange: (value: string) => void;
  /** How long a hover waits before an option's tooltip shows, in ms. */
  tooltipDelay?: number;
};

export const SwitchTab = ({
  options,
  value,
  onChange,
  tooltipDelay,
}: Props) => (
  <div className="inline-flex items-center gap-1 border border-neutral-200 bg-white p-1">
    {options.map((option) => {
      const button = (
        <button
          type="button"
          onClick={() => onChange(option.value)}
          aria-label={option.icon ? option.label : undefined}
          className={tw(
            "flex h-6 items-center justify-center text-xs transition-colors duration-ground",
            option.icon ? "w-7" : "min-w-[40px] px-2",
            option.value === value
              ? "bg-neutral-200 font-medium text-neutral-900"
              : "font-normal text-neutral-500 hover:text-neutral-900",
          )}
        >
          {option.icon ? (
            <Icon icon={option.icon} className="h-4 w-4" />
          ) : (
            option.label
          )}
        </button>
      );
      return option.tooltip ? (
        <Tooltip
          key={option.value}
          content={option.tooltip}
          delayDuration={tooltipDelay}
        >
          {button}
        </Tooltip>
      ) : (
        <Fragment key={option.value}>{button}</Fragment>
      );
    })}
  </div>
);
