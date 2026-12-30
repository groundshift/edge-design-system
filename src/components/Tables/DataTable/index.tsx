import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Icon from "@/components/Icon";
import { IconButton } from "@/components/Buttons/IconButton";
import { ContextMenu, type ContextMenuItemDef } from "@/components/ContextMenu";
import { Menu, type MenuItemDef } from "@/components/Menu";
import { Skeleton } from "@/components/Skeleton";
import { tw } from "@/utils/tw";
import {
  useViewModel,
  getCellValue,
  nextSort,
  type ColumnDef,
  type SortState,
  type CheckboxState,
} from "./viewModel";

export type { ColumnDef, SortState };

type Props<T extends object> = {
  columns: ColumnDef<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  sortState?: SortState;
  onSort?: (state: SortState) => void;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  /** Right-click menu. Defaults to `rowActions` when that is set. */
  contextMenu?: (row: T) => ContextMenuItemDef[];
  /** Adds a trailing ⋯ menu column; the same items feed right-click. */
  rowActions?: (row: T) => MenuItemDef[];
  /** Shows skeleton rows instead of data or the empty state. */
  loading?: boolean;
  emptyState?: ReactNode;
  showCheckbox?: boolean;
  onRowClick?: (row: T) => void;
  rowCursor?: "pointer" | "default";
};

const LOADING_ROWS = 5;
const SKELETON_WIDTHS = ["w-3/4", "w-1/2", "w-2/3", "w-3/5", "w-1/3"];

/** The ⋯ menu's items for the right-click ContextMenu, labels included. */
const toContextItems = (items: MenuItemDef[]): ContextMenuItemDef[] =>
  items.flatMap((item): ContextMenuItemDef[] => {
    if ("type" in item) {
      if (item.type === "separator") return [{ type: "separator" }];
      if (item.type === "label") return [{ type: "label", label: item.label }];
      if (item.type === "sub") {
        return [
          {
            type: "sub",
            label: item.label,
            icon: item.icon,
            items: toContextItems(item.items),
          },
        ];
      }
    }
    return [
      {
        label: item.label,
        icon: item.icon,
        onClick: item.onSelect,
        disabled: item.disabled,
        danger: item.danger,
      },
    ];
  });

const RowCheckbox = ({
  state,
  onClick,
}: {
  state: CheckboxState;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
    className={tw(
      "flex h-4 w-4 shrink-0 items-center justify-center transition-colors duration-ground",
      state === "unchecked"
        ? "border border-neutral-400 bg-white hover:border-neutral-900"
        : "border border-neutral-900 bg-neutral-900",
    )}
  >
    {state === "checked" && (
      <Icon icon="check" className="h-2.5 w-2.5 text-white" />
    )}
    {state === "indeterminate" && (
      <span className="h-[2px] w-1.5 bg-neutral-50" />
    )}
  </button>
);

export function DataTable<T extends object>({
  columns,
  data,
  keyExtractor,
  sortState,
  onSort,
  selectedIds = [],
  onSelectionChange,
  contextMenu,
  rowActions,
  loading = false,
  emptyState,
  showCheckbox = true,
  onRowClick,
  rowCursor,
}: Props<T>) {
  const { t } = useTranslation();
  const { sortedData, toggleRow, toggleAll, headerCheckboxState } =
    useViewModel({
      data,
      keyExtractor,
      sortState,
      selectedIds,
      onSelectionChange,
    });

  const rightClickMenu =
    contextMenu ??
    (rowActions ? (row: T) => toContextItems(rowActions(row)) : undefined);

  const cellClass = (col: ColumnDef<T>) =>
    tw(
      col.width ?? "flex-1",
      "min-w-0 px-2",
      col.align === "right" && "flex justify-end text-right",
    );

  return (
    <div>
      {/* Header */}
      <div className="flex h-[38px] items-center border-b border-neutral-200 bg-white">
        {showCheckbox && (
          <div className="flex w-[36px] shrink-0 items-center justify-center px-2">
            <RowCheckbox state={headerCheckboxState} onClick={toggleAll} />
          </div>
        )}
        {columns.map((col) => {
          const isActive = sortState?.key === col.key;
          const isDesc = isActive && sortState?.direction === "desc";

          return (
            <div key={col.key} className={cellClass(col)}>
              {col.sortable ? (
                <button
                  type="button"
                  className="group flex h-6 select-none items-center gap-2 text-neutral-500 hover:text-neutral-900"
                  onClick={() => onSort?.(nextSort(sortState ?? null, col.key))}
                >
                  {col.icon && <Icon icon={col.icon} className="h-4 w-4" />}
                  <span className="whitespace-nowrap text-xs font-medium uppercase tracking-wide">
                    {col.header}
                  </span>
                  <div
                    className={tw(
                      "flex h-5 w-5 items-center justify-center bg-neutral-100",
                      isActive ? "visible" : "invisible group-hover:visible",
                    )}
                  >
                    <Icon
                      icon="arrow-up"
                      className={tw(
                        "h-4 w-4 text-neutral-900 transition-transform",
                        isDesc ? "rotate-180" : "rotate-0",
                      )}
                    />
                  </div>
                </button>
              ) : (
                <div className="flex select-none items-center gap-2 whitespace-nowrap text-xs font-medium uppercase tracking-wide text-neutral-500">
                  {col.icon && <Icon icon={col.icon} className="h-4 w-4" />}
                  <span>{col.header}</span>
                </div>
              )}
            </div>
          );
        })}
        {rowActions && <div className="w-[44px] shrink-0" />}
      </div>

      {/* Rows */}
      {loading ? (
        Array.from({ length: LOADING_ROWS }, (_, rowIndex) => (
          <div
            key={rowIndex}
            aria-hidden
            className="flex h-[42px] items-center border-b border-neutral-200"
          >
            {showCheckbox && <div className="w-[36px] shrink-0" />}
            {columns.map((col, colIndex) => (
              <div key={col.key} className={cellClass(col)}>
                <Skeleton
                  className={tw(
                    "h-3",
                    SKELETON_WIDTHS[
                      (rowIndex + colIndex) % SKELETON_WIDTHS.length
                    ],
                  )}
                />
              </div>
            ))}
            {rowActions && <div className="w-[44px] shrink-0" />}
          </div>
        ))
      ) : data.length === 0 ? (
        <div className="flex items-center justify-center py-16">
          {emptyState ?? (
            <span className="text-sm text-neutral-500">
              {t("components.table.noData")}
            </span>
          )}
        </div>
      ) : (
        sortedData.map((row) => {
          const id = keyExtractor(row);
          const isSelected = selectedIds.includes(id);

          const rowContent = (
            <div
              onClick={() => onRowClick?.(row)}
              className={tw(
                "flex h-[42px] select-none items-center border-b border-neutral-200 text-sm text-neutral-700",
                isSelected
                  ? "bg-neutral-100/70"
                  : "hover:bg-neutral-50 data-[state=open]:bg-neutral-50",
                rowCursor === "default"
                  ? "cursor-default"
                  : onRowClick && "cursor-pointer",
              )}
            >
              {showCheckbox && (
                <div className="flex w-[36px] shrink-0 items-center justify-center px-2">
                  <RowCheckbox
                    state={isSelected ? "checked" : "unchecked"}
                    onClick={() => toggleRow(id)}
                  />
                </div>
              )}
              {columns.map((col) => {
                const value = getCellValue(row, col.key);
                return (
                  <div key={col.key} className={cellClass(col)}>
                    {col.render ? col.render(value, row) : String(value ?? "")}
                  </div>
                );
              })}
              {rowActions && (
                <div
                  className="flex w-[44px] shrink-0 justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Menu
                    align="end"
                    items={rowActions(row)}
                    trigger={
                      <IconButton
                        icon="more-horiz"
                        aria-label={t("components.table.rowActions")}
                        className="data-[state=open]:bg-neutral-100 data-[state=open]:text-neutral-900"
                      />
                    }
                  />
                </div>
              )}
            </div>
          );

          return rightClickMenu ? (
            <ContextMenu
              key={id}
              trigger={rowContent}
              items={rightClickMenu(row)}
            />
          ) : (
            <div key={id}>{rowContent}</div>
          );
        })
      )}
    </div>
  );
}
