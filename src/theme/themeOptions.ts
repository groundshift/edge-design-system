import type { ParseKeys } from "i18next";
import type { IconEnum } from "@/components/Icon/viewModel";
import type { ThemePreference } from "./themePreference";

/** The three choices, in order, for every theme switch (text via t()). */
export const THEME_OPTIONS: {
  value: ThemePreference;
  labelKey: ParseKeys<"common">;
  icon: IconEnum;
  descriptionKey: ParseKeys<"common">;
}[] = [
  {
    value: "light",
    labelKey: "theme.light",
    icon: "light-theme",
    descriptionKey: "theme.lightDescription",
  },
  {
    value: "dark",
    labelKey: "theme.dark",
    icon: "dark-theme",
    descriptionKey: "theme.darkDescription",
  },
  {
    value: "system",
    labelKey: "theme.system",
    icon: "system-theme",
    descriptionKey: "theme.systemDescription",
  },
];

export const THEME_ICON: Record<ThemePreference, IconEnum> = {
  light: "light-theme",
  dark: "dark-theme",
  system: "system-theme",
};
