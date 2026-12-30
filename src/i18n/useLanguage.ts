import { useTranslation } from "react-i18next";
import { currentLanguage, setLanguage } from ".";

/**
 * The current language and a local switch (this device only).
 */
export const useLanguage = () => {
  // Subscribes to language changes, so the caller re-renders.
  useTranslation();
  return { language: currentLanguage(), setLanguage };
};
