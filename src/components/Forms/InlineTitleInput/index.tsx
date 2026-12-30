import { useSeededState } from "@/hooks/useSeededState";

type Props = {
  /** The saved title; local edits reset whenever it changes. */
  value: string;
  onSave: (value: string) => void;
  "aria-label": string;
};

/**
 * Ghost title for FocusHeader pages (workflow editor, action plan): reads
 * as plain text, tints on hover, gets a square ink frame while editing.
 * Saves on blur or Enter (trimmed; blank reverts), Esc reverts.
 */
export const InlineTitleInput = ({ value, onSave, ...props }: Props) => {
  const [draft, setDraft] = useSeededState(value, () => value, value);

  const commit = () => {
    const next = draft.trim();
    if (!next) return setDraft(value);
    if (next !== value) onSave(next);
  };

  return (
    <input
      aria-label={props["aria-label"]}
      value={draft}
      size={Math.min(Math.max(draft.length, 8), 48)}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === "Enter") e.currentTarget.blur();
        if (e.key === "Escape") {
          setDraft(value);
          // Blur after the revert lands, so commit() sees the old value.
          const input = e.currentTarget;
          requestAnimationFrame(() => input.blur());
        }
      }}
      className="h-7 min-w-0 truncate border border-transparent bg-transparent px-1.5 text-[15px] font-medium text-neutral-900 outline-none transition-colors duration-ground hover:bg-neutral-100 focus:border-neutral-900 focus:bg-white"
    />
  );
};
