import type { ReactNode } from "react";
import type { IconEnum } from "@/components/Icon/viewModel";
import { SquareIcon } from "@/components/SquareIcon";
import { tw } from "@/utils/tw";

type Props = {
  header: string;
  description: string;
  icon?: IconEnum;
  align?: "left" | "center";
  children?: ReactNode;
};

/** Empty / error state. */
export const FallbackDisplay = ({
  icon,
  header,
  description,
  align = "left",
  children,
}: Props) => (
  <div
    className={tw(
      "flex select-none flex-col justify-center gap-4",
      align === "center" && "items-center",
    )}
  >
    {icon && <SquareIcon icon={icon} />}
    <div
      className={tw(
        "flex w-full max-w-[320px] flex-col justify-center gap-1",
        align === "center" && "items-center",
      )}
    >
      <h3 className="text-center text-base font-medium text-neutral-900">
        {header}
      </h3>
      <p
        className={tw(
          "text-xs text-neutral-500",
          align === "center" && "text-center",
        )}
      >
        {description}
      </p>
    </div>
    {children}
  </div>
);
