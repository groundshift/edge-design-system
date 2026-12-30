import WORDMARK_ON_LIGHT from "@/assets/logos/groundshift-logo-black.svg?inline";
import WORDMARK_ON_DARK from "@/assets/logos/groundshift-logo-light.svg?inline";
import MARK_ON_LIGHT from "@/assets/logos/gs-icon-black.svg?inline";
import MARK_ON_DARK from "@/assets/logos/gs-icon-light.svg?inline";
import { tw } from "@/utils/tw";

const SOURCES = {
  wordmark: [WORDMARK_ON_LIGHT, WORDMARK_ON_DARK],
  mark: [MARK_ON_LIGHT, MARK_ON_DARK],
} as const;

type Props = {
  variant: "wordmark" | "mark";
  className?: string;
  alt?: string;
};

/**
 * The Groundshift wordmark or mark in the current theme. Both versions are
 * rendered and CSS shows one, so the first frame is already right. They stay
 * images: the wordmark's <mask> ids would clash if it were inlined twice.
 */
export const Logo = ({ variant, className, alt = "Groundshift" }: Props) => {
  const [onLight, onDark] = SOURCES[variant];
  return (
    <>
      <img src={onLight} alt={alt} className={tw(className, "dark:hidden")} />
      <img
        src={onDark}
        alt={alt}
        className={tw(className, "hidden dark:block")}
      />
    </>
  );
};
