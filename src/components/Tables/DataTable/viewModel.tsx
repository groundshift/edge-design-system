import { useMemo, type ReactNode } from "react";
import type { IconEnum } from "@/components/Icon/viewModel";

export type ColumnDef<T> = {
  key: string;
  header: string;
  icon?: IconEnum;
  width?: string;
  sortable?: boolean;
  /** Right-align numbers. */
  align?: "left" | "right";
  render?: (value: unknown, row: T) => ReactNode;
};

export type SortState = { key: string; direction: "asc" | "desc" } | null;

export type CheckboxState = "checked" | "unchecked" | "indeterminate";

export function getCellValue<T extends object>(row: T, key: string): unknown {
  return key.split(".").reduce<unknown>((acc, part) => {
    if (acc !== null && acc !== undefined && typeof acc === "object") {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, row);
}

export function nextSort(current: SortState, key: string): SortState {
  if (!current || current.key !== key) return { key, direction: "asc" };
  if (current.direction === "asc") return { key, direction: "desc" };
  return null;
}

type UseViewModelParams<T extends object> = {
  data: T[];
  keyExtractor: (row: T) => string;
  sortState?: SortState;
  selectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
};

export function useViewModel<T extends object>({
  data,
  keyExtractor,
  sortState,
  selectedIds = [],
  onSelectionChange,
}: UseViewModelParams<T>) {
  const sortedData = useMemo(() => {
    if (!sortState) return data;
    return [...data].sort((a, b) => {
      const av = getCellValue(a, sortState.key) ?? "";
      const bv = getCellValue(b, sortState.key) ?? "";
      const cmp = av < bv ? -1 : av > bv ? 1 : 0;
      return sortState.direction === "asc" ? cmp : -cmp;
    });
  }, [data, sortState]);

  function toggleRow(id: string) {
    if (!onSelectionChange) return;
    if (selectedIds.includes(id)) {
      onSelectionChange(selectedIds.filter((s) => s !== id));
    } else {
      onSelectionChange([...selectedIds, id]);
    }
  }

  function toggleAll() {
    if (!onSelectionChange) return;
    if (selectedIds.length === data.length) {
      onSelectionChange([]);
    } else {
      onSelectionChange(data.map((row) => keyExtractor(row)));
    }
  }

  const headerCheckboxState: CheckboxState =
    data.length > 0 && selectedIds.length === data.length
      ? "checked"
      : selectedIds.length > 0
        ? "indeterminate"
        : "unchecked";

  return { sortedData, toggleRow, toggleAll, headerCheckboxState };
}
