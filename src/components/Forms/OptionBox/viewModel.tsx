import { useEffect, useRef, useState } from "react";

type Options<TOption> = {
  options: TOption[];
  /** The text search matches against (the label by default). */
  getOptionSearchText: (option: TOption) => string;
};

const PAGE = 8;

export function useViewModel<TOption>({
  options,
  getOptionSearchText,
}: Options<TOption>) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  /** The highlighted row in `filtered` (keyboard and hover share it). */
  const [activeIndex, setActiveIndex] = useState(0);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const filtered = options.filter((opt) =>
    getOptionSearchText(opt).toLowerCase().includes(search.toLowerCase()),
  );

  // New search text: start from the first match.
  useEffect(() => {
    setActiveIndex(0);
  }, [search]);

  // Keep the highlighted row visible.
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${activeIndex}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  const handleClose = () => {
    setOpen(false);
    setSearch("");
  };

  /** Arrow / Home / End / Page keys; returns true when it moved. */
  const move = (key: string) => {
    const last = filtered.length - 1;
    if (last < 0) return false;
    const clamp = (i: number) => Math.min(Math.max(i, 0), last);
    const next: Record<string, number> = {
      ArrowDown: clamp(activeIndex + 1),
      ArrowUp: clamp(activeIndex - 1),
      Home: 0,
      End: last,
      PageDown: clamp(activeIndex + PAGE),
      PageUp: clamp(activeIndex - PAGE),
    };
    if (!(key in next)) return false;
    setActiveIndex(next[key]);
    return true;
  };

  return {
    open,
    setOpen,
    search,
    setSearch,
    searchInputRef,
    listRef,
    filtered,
    activeIndex,
    setActiveIndex,
    move,
    handleClose,
  };
}
