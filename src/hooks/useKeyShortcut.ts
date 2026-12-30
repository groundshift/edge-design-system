import { useEffect, useRef } from "react";

const OPEN_OVERLAY =
  '[role="dialog"][data-state="open"], [role="menu"][data-state="open"]';

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable);

/**
 * The keys a shortcut can match: the printed key, plus the physical one
 * (`event.code`: KeyC, Digit3) when the printed key isn't a Latin letter or
 * digit. So on Thai Kedmanee, where the C key types "แ", it's `["แ", "c"]`,
 * while Latin layouts (AZERTY…) keep only their printed letters.
 */
export const shortcutKeys = (event: Pick<KeyboardEvent, "key" | "code">) => {
  const printed = event.key.toLowerCase();
  if (/^[a-z0-9]$/.test(printed)) return [printed];
  const physical = /^(?:Key([A-Z])|Digit(\d))$/.exec(event.code);
  return physical
    ? [printed, (physical[1] ?? physical[2]).toLowerCase()]
    : [printed];
};

/**
 * Single-key page shortcuts, e.g. `{ v: select, h: pan }` in the workflow
 * editor. Ignored with Cmd / Ctrl / Alt held, while typing in a field, and
 * while a dialog or menu is open (so they never stack dialogs).
 */
export const useKeyShortcuts = (
  handlers: Record<string, () => void>,
  enabled = true,
) => {
  // Latest handlers without re-subscribing on every render.
  const handlersRef = useRef(handlers);
  useEffect(() => {
    handlersRef.current = handlers;
  }, [handlers]);

  useEffect(() => {
    if (!enabled) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const key = shortcutKeys(e).find((k) => k in handlersRef.current);
      const handler = key ? handlersRef.current[key] : undefined;
      if (!handler) return;
      if (isTyping(e.target)) return;
      if (document.querySelector(OPEN_OVERLAY)) return;
      e.preventDefault();
      handler();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled]);
};

/** One shortcut, e.g. "c" to create. Same rules as useKeyShortcuts. */
export const useKeyShortcut = (
  key: string,
  handler: () => void,
  enabled = true,
) => useKeyShortcuts({ [key.toLowerCase()]: handler }, enabled);
