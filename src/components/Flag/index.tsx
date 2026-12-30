import WorldFlag from "react-world-flags";
import { tw } from "@/utils/tw";

type Props = {
  /** ISO 3166-1 alpha-2, e.g. "TH". */
  code: string;
  className?: string;
};

/** 16×12 rectangular flag with a hairline border (square corners). */
export const Flag = ({ code, className }: Props) => (
  <WorldFlag
    code={code}
    aria-hidden
    className={tw(
      "h-3 w-4 shrink-0 border border-neutral-200 object-cover",
      className,
    )}
  />
);
