import * as RadixTooltip from "@radix-ui/react-tooltip";
import type { ReactElement, ReactNode } from "react";
import { tw } from "@/utils/tw";

type Props = {
  content: ReactNode;
  children: ReactElement;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  delayDuration?: number;
  className?: string;
};

/**
 * Radix tooltip (replaces the main app's MUI one). Needs a
 * `<TooltipProvider>` ancestor: the Edge Mono gallery mounts one.
 */
export const Tooltip = ({
  content,
  children,
  side = "top",
  align = "center",
  delayDuration = 400,
  className,
}: Props) => (
  <RadixTooltip.Root delayDuration={delayDuration}>
    <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
    <RadixTooltip.Portal>
      <RadixTooltip.Content
        side={side}
        align={align}
        sideOffset={6}
        className={tw(
          "z-[100] max-w-xs border border-neutral-900 bg-neutral-900 px-2 py-1 text-xxs font-medium text-white shadow-lg data-[state=closed]:animate-fadeOutFast data-[state=delayed-open]:animate-fadeInFast",
          className,
        )}
      >
        {content}
      </RadixTooltip.Content>
    </RadixTooltip.Portal>
  </RadixTooltip.Root>
);

export const TooltipProvider = RadixTooltip.Provider;
