import { extendTailwindMerge } from "tailwind-merge";

type TwTypes = string | false | 0 | 0n | null | undefined;

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": ["text-xxs"],
    },
  },
});

export const tw = (...className: TwTypes[]) => {
  return twMerge(className);
};
