type NavigatorWithUAData = Navigator & {
  userAgentData?: { platform?: string };
};

export const isMac = (): boolean => {
  if (typeof navigator === "undefined") return false;
  const nav = navigator as NavigatorWithUAData;
  const platform = nav.userAgentData?.platform ?? nav.platform ?? "";
  return /mac|iphone|ipad/i.test(platform);
};

/** Label for the primary modifier in shortcut hints: "⌘" or "Ctrl". */
export const MOD_KEY_LABEL = isMac() ? "⌘" : "Ctrl";
