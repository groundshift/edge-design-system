import { useId } from "react";
import { useTranslation } from "react-i18next";
import * as Popover from "@radix-ui/react-popover";
import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";
import { tw } from "@/utils/tw";
import { useViewModel } from "../OptionBox/viewModel";

export type SelectChipOption = {
  label: string;
  value: string;
  icon?: IconEnum;
};

type Props = {
  /** Optional label on the left (96px), as in a label/value row. */
  label?: string;
  icon?: IconEnum;
  /** Shown when nothing in `options` is selected (e.g. read-only values). */
  value?: string;
  placeholder?: string;
  selectedId?: string;
  options?: SelectChipOption[];
  onSelect?: (option: SelectChipOption) => void;
  readOnly?: boolean;
  enableSearch?: boolean;
  searchPlaceholder?: string;
  /** Accessible name when there's no visible `label`. */
  "aria-label"?: string;
  className?: string;
};

/**
 * A light, inline select: an icon and the value, no box until you point at
 * it (a hairline on hover, ink when open) and no chevron. For label/value
 * rows that should read like text, not like a form. Keyboard: ↑ ↓ open and
 * move, Enter picks, Esc closes. Controlled by `selectedId`.
 */
export const SelectChip = ({
  label,
  icon,
  value,
  placeholder,
  selectedId,
  options = [],
  onSelect,
  readOnly,
  enableSearch = false,
  searchPlaceholder,
  "aria-label": ariaLabel,
  className,
}: Props) => {
  const { t } = useTranslation();
  const {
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
  } = useViewModel({ options, getOptionSearchText: (o) => o.label });
  const listId = useId();
  const optionId = (index: number) => `${listId}-option-${index}`;

  const selected = options.find((o) => o.value === selectedId) ?? null;
  const shownIcon = selected?.icon ?? icon;
  const shownLabel = selected?.label ?? value;

  const openList = () => {
    if (readOnly) return;
    const index = options.findIndex((o) => o.value === selectedId);
    setActiveIndex(Math.max(index, 0));
    setOpen(true);
  };

  const handleSelect = (option: SelectChipOption) => {
    onSelect?.(option);
    handleClose();
  };

  const onListKeyDown = (event: React.KeyboardEvent) => {
    if (move(event.key)) {
      event.preventDefault();
      return;
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const option = filtered[activeIndex];
      if (option) handleSelect(option);
    } else if (event.key === "Tab") {
      handleClose();
    }
  };

  const chip = (
    <>
      {shownIcon && (
        <Icon icon={shownIcon} className="h-4 w-4 shrink-0 text-neutral-500" />
      )}
      <span
        className={tw(
          "truncate text-xs",
          shownLabel ? "font-medium text-neutral-900" : "text-neutral-500",
        )}
      >
        {shownLabel ?? placeholder}
      </span>
    </>
  );

  return (
    <div className={tw("flex min-w-0 items-center", className)}>
      {label && (
        <span className="w-24 shrink-0 text-xs text-neutral-500">{label}</span>
      )}

      {readOnly ? (
        <span className="flex h-7 min-w-0 items-center gap-2 border border-transparent pl-1.5 pr-2">
          {chip}
        </span>
      ) : (
        <Popover.Root
          modal
          open={open}
          onOpenChange={(next) => (next ? openList() : handleClose())}
        >
          <Popover.Trigger asChild>
            <button
              type="button"
              aria-haspopup="listbox"
              aria-label={ariaLabel ?? label}
              onKeyDown={(event) => {
                if (open) return;
                if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                  event.preventDefault();
                  openList();
                }
              }}
              className={tw(
                "flex h-7 min-w-0 items-center gap-2 border border-transparent pl-1.5 pr-2 text-left outline-none transition-colors duration-ground",
                "hover:border-neutral-200 hover:bg-neutral-100",
                "focus-visible:border-neutral-900",
                "data-[state=open]:border-neutral-900 data-[state=open]:bg-white",
              )}
            >
              {chip}
            </button>
          </Popover.Trigger>

          <Popover.Portal>
            <Popover.Content
              align="start"
              sideOffset={4}
              tabIndex={-1}
              onOpenAutoFocus={(e) => {
                e.preventDefault();
                if (enableSearch) searchInputRef.current?.focus();
                else (e.currentTarget as HTMLElement | null)?.focus();
              }}
              onKeyDown={onListKeyDown}
              className="z-[80] w-[240px] overflow-hidden border border-neutral-300 bg-white shadow-soft-lift outline-none data-[state=closed]:animate-fadeOutFast data-[state=open]:animate-fadeInFast"
            >
              {enableSearch && (
                <div className="border-b border-neutral-200 px-3 py-1.5">
                  <input
                    ref={searchInputRef}
                    role="combobox"
                    aria-expanded={open}
                    aria-controls={listId}
                    aria-activedescendant={
                      filtered.length ? optionId(activeIndex) : undefined
                    }
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={searchPlaceholder ?? t("components.search")}
                    className="w-full bg-transparent text-xs text-neutral-900 outline-none placeholder:text-neutral-400"
                  />
                </div>
              )}
              <div
                ref={listRef}
                id={listId}
                role="listbox"
                className="max-h-[300px] overflow-y-auto p-1"
              >
                {filtered.length === 0 ? (
                  <p className="px-2 py-2 text-xs text-neutral-500">
                    {t("components.noResults")}
                  </p>
                ) : (
                  filtered.map((option, index) => (
                    <div
                      key={option.value}
                      id={optionId(index)}
                      role="option"
                      aria-selected={option.value === selectedId}
                      data-index={index}
                      onClick={() => handleSelect(option)}
                      onMouseMove={() =>
                        index !== activeIndex && setActiveIndex(index)
                      }
                      className={tw(
                        "flex h-8 cursor-default items-center justify-between gap-2 px-2 text-neutral-600",
                        index === activeIndex &&
                          "bg-neutral-100 text-neutral-900",
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        {option.icon && (
                          <Icon
                            icon={option.icon}
                            className="h-4 w-4 shrink-0"
                          />
                        )}
                        <span className="truncate text-xs">{option.label}</span>
                      </span>
                      {option.value === selectedId && (
                        <Icon
                          icon="check"
                          className="h-4 w-4 shrink-0 text-neutral-900"
                        />
                      )}
                    </div>
                  ))
                )}
              </div>
            </Popover.Content>
          </Popover.Portal>
        </Popover.Root>
      )}
    </div>
  );
};
