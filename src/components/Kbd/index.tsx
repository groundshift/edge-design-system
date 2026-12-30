import type { ReactNode } from "react";
import { tw } from "@/utils/tw";

const variantClass = {
  default: "border-neutral-300 bg-white text-neutral-600",
  /** On an ink (primary) button. */
  inverse: "border-neutral-600 bg-neutral-800 text-neutral-200",
} as const;

/** Keyboard key hint, e.g. <Kbd>⌘</Kbd><Kbd>K</Kbd>. */
export const Kbd = ({
  children,
  variant = "default",
  className,
}: {
  children: ReactNode;
  variant?: keyof typeof variantClass;
  className?: string;
}) => (
  <kbd
    className={tw(
      "inline-flex h-5 min-w-5 items-center justify-center border px-1 font-mono text-[11px] font-medium leading-none",
      variantClass[variant],
      className,
    )}
  >
    {children}
  </kbd>
);
