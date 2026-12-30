import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ThemeContext } from "./ThemeContext";
import {
  applyTheme,
  isThemeStorageKey,
  readThemePreference,
  resolveTheme,
  SYSTEM_DARK_QUERY,
  writeThemePreference,
  type ResolvedTheme,
  type ThemePreference,
} from "./themePreference";

export interface ThemeContextValues {
  /** What the user picked; System follows the device. */
  preference: ThemePreference;
  /** The theme on screen. */
  resolved: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
}

/**
 * Light / dark / system. index.html's pre-paint script sets the first frame
 * from the same `gs-theme` value; this keeps <html> in sync afterwards,
 * follows the device on System, and picks up changes from other tabs.
 */
export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [preference, setPreferenceState] =
    useState<ThemePreference>(readThemePreference);
  const [systemDark, setSystemDark] = useState(
    () => matchMedia(SYSTEM_DARK_QUERY).matches,
  );

  useEffect(() => {
    const query = matchMedia(SYSTEM_DARK_QUERY);
    const onChange = () => setSystemDark(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (isThemeStorageKey(event.key)) {
        setPreferenceState(readThemePreference());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const resolved = resolveTheme(preference, systemDark);

  useLayoutEffect(() => {
    applyTheme(resolved);
  }, [resolved]);

  const setPreference = useCallback((next: ThemePreference) => {
    writeThemePreference(next);
    setPreferenceState(next);
  }, []);

  const value = useMemo(
    () => ({ preference, resolved, setPreference }),
    [preference, resolved, setPreference],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
