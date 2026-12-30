import { useId, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";
import type { IconEnum } from "@/components/Icon/viewModel";
import { tw } from "@/utils/tw";
import * as Popover from "@radix-ui/react-popover";
import { useViewModel } from "./viewModel";

type Props<TOption> = {
  options: TOption[];
  value?: TOption;
  onSelect: (value: TOption) => void;
  getOptionLabel: (option: TOption) => string;
  getOptionValue: (option: TOption) => string | number;
  /**
   * Several options can be chosen: the check shows on each chosen row (instead
   * of on `value`'s). Pair with `keepOpenOnSelect`.
   */
  isOptionSelected?: (option: TOption) => boolean;
  /** Picking an option leaves the list open, until the user closes it. */
  keepOpenOnSelect?: boolean;
  getOptionIcon?: (option: TOption) => IconEnum;
  /** Custom marker before the label (e.g. a flag) when there's no icon. */
  getOptionLeading?: (option: TOption) => ReactNode;
  /** What search matches against, when it isn't just the label (e.g. "THB Thai Baht"). */
  getOptionSearchText?: (option: TOption) => string;
  /** A line under each option's label in the list (e.g. what a role can do). */
  getOptionDescription?: (option: TOption) => string | undefined;
  /** A badge right after each option's label (e.g. a site's type). */
  getOptionBadge?: (option: TOption) => ReactNode;
  /** Also show the selected option's description under the field. */
  showSelectedDescription?: boolean;
  label?: string;
  caption?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  enableSearch?: boolean;
  searchPlaceholder?: string;
  className?: {
    label?: string;
    caption?: string;
    trigger?: string;
    content?: string;
    /** The scrolling list (default max height 340px): shorter lists open below more often. */
    list?: string;
    /** Each option's description line (e.g. `truncate` to keep it to one line). */
    descriptionLine?: string;
  };
};

/** Generic single select (Radix Popover), ported from the main app. */
export function OptionBox<TOption>({
  options,
  value,
  onSelect,
  getOptionLabel,
  getOptionValue,
  isOptionSelected,
  keepOpenOnSelect = false,
  getOptionIcon,
  getOptionLeading,
  getOptionSearchText,
  getOptionDescription,
  getOptionBadge,
  showSelectedDescription = false,
  label,
  caption,
  placeholder,
  disabled,
  error,
  enableSearch = false,
  searchPlaceholder,
  className,
}: Props<TOption>) {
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
  } = useViewModel({
    options,
    getOptionSearchText: getOptionSearchText ?? getOptionLabel,
  });
  const listId = useId();
  const optionId = (index: number) => `${listId}-option-${index}`;

  // Open with the current value highlighted (else the first option).
  const openList = () => {
    if (disabled) return;
    const selected = value
      ? options.findIndex((o) => getOptionValue(o) === getOptionValue(value))
      : -1;
    setActiveIndex(Math.max(selected, 0));
    setOpen(true);
  };

  // ↑ ↓ Home End PageUp PageDown move, Enter picks, Tab closes; Esc is
  // Radix's. With search the input has focus and its keys bubble here.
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

  const selectedLabel = value ? getOptionLabel(value) : undefined;
  const selectedIcon =
    value && getOptionIcon ? getOptionIcon(value) : undefined;
  const selectedLeading =
    value && !selectedIcon && getOptionLeading ? getOptionLeading(value) : null;
  const selectedDescription =
    value && showSelectedDescription
      ? getOptionDescription?.(value)
      : undefined;

  const handleSelect = (opt: TOption) => {
    onSelect(opt);
    if (!keepOpenOnSelect) handleClose();
  };

  return (
    <div className="space-y-1">
      {label && (
        <label
          className={tw(
            "block text-xs font-medium text-neutral-700",
            className?.label,
          )}
        >
          {label}
        </label>
      )}
      {caption && (
        <p
          className={tw(
            "text-left text-xs text-neutral-500",
            className?.caption,
          )}
        >
          {caption}
        </p>
      )}

      <Popover.Root
        modal
        open={open}
        onOpenChange={(next) => {
          if (next) openList();
          else handleClose();
        }}
      >
        <Popover.Trigger asChild>
          <button
            type="button"
            disabled={disabled}
            aria-haspopup="listbox"
            onKeyDown={(event) => {
              if (open) return;
              if (event.key === "ArrowDown" || event.key === "ArrowUp") {
                event.preventDefault();
                openList();
              }
            }}
            className={tw(
              "group flex h-[32px] w-full items-center justify-between gap-2 border border-neutral-300 bg-white px-3 py-1.5 text-left text-sm text-neutral-900 outline-none",
              "data-[state=open]:border-neutral-900 data-[state=open]:ring-1 data-[state=open]:ring-neutral-900",
              "transition-all duration-ground",
              error && "border-error-600 ring-1 ring-error-600",
              disabled && "cursor-not-allowed bg-neutral-100 text-neutral-500",
              className?.trigger,
            )}
          >
            <span className="flex min-w-0 items-center gap-2">
              {!selectedIcon && selectedLeading}
              {selectedIcon && (
                <Icon icon={selectedIcon} className="h-4 w-4 shrink-0" />
              )}
              <span className="truncate">
                {selectedLabel ?? (
                  <span className="text-neutral-400">{placeholder}</span>
                )}
              </span>
            </span>
            <Icon
              icon="unfold-more"
              className="h-4 w-4 shrink-0 text-neutral-500 group-data-[state=open]:text-neutral-900"
            />
          </button>
        </Popover.Trigger>

        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={4}
            onOpenAutoFocus={(e) => {
              e.preventDefault();
              // Search input, else the panel itself, so keys work at once.
              if (enableSearch) searchInputRef.current?.focus();
              else (e.currentTarget as HTMLElement | null)?.focus();
            }}
            tabIndex={-1}
            onKeyDown={onListKeyDown}
            className={tw(
              "z-[80] w-[var(--radix-popover-trigger-width)] min-w-[200px] overflow-hidden border border-neutral-300 bg-white shadow-xl outline-none data-[state=closed]:animate-fadeOutFast data-[state=open]:animate-fadeInFast",
              className?.content,
            )}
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
              className={tw(
                "max-h-[340px] overflow-y-auto p-1",
                className?.list,
              )}
            >
              {filtered.length === 0 ? (
                <p className="px-3 py-2 text-xs text-neutral-500">
                  {t("components.noResults")}
                </p>
              ) : (
                filtered.map((opt, index) => {
                  const optIcon = getOptionIcon?.(opt);
                  const description = getOptionDescription?.(opt);
                  const badge = getOptionBadge?.(opt);
                  const isSelected = isOptionSelected
                    ? isOptionSelected(opt)
                    : value !== undefined &&
                      getOptionValue(opt) === getOptionValue(value);

                  return (
                    <div
                      key={getOptionValue(opt)}
                      id={optionId(index)}
                      role="option"
                      aria-selected={isSelected}
                      data-index={index}
                      onClick={() => handleSelect(opt)}
                      onMouseMove={() =>
                        index !== activeIndex && setActiveIndex(index)
                      }
                      className={tw(
                        "flex cursor-default justify-between gap-2 px-2 text-neutral-600",
                        description ? "items-start py-1.5" : "h-8 items-center",
                        index === activeIndex &&
                          "bg-neutral-100 text-neutral-900",
                      )}
                    >
                      <span className="min-w-0">
                        <span className="flex min-w-0 items-center gap-2">
                          {!optIcon && getOptionLeading?.(opt)}
                          {optIcon && (
                            <Icon icon={optIcon} className="h-4 w-4 shrink-0" />
                          )}
                          <span className="truncate text-xs">
                            {getOptionLabel(opt)}
                          </span>
                          {badge && <span className="shrink-0">{badge}</span>}
                        </span>
                        {description && (
                          <span
                            className={tw(
                              "mt-0.5 block text-[11px] leading-snug text-neutral-500",
                              className?.descriptionLine,
                            )}
                          >
                            {description}
                          </span>
                        )}
                      </span>
                      {isSelected && (
                        <Icon
                          icon="check"
                          className="h-4 w-4 shrink-0 text-neutral-900"
                        />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>

      {selectedDescription && (
        <p className="text-xs text-neutral-500">{selectedDescription}</p>
      )}
      {error && <p className="text-xs text-error-600">{error}</p>}
    </div>
  );
}
