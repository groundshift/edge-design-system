import { useEffect, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

// Buffers `computeValue()` into local state exactly once per distinct
// `seedKey` — re-deriving only when the key changes, not on every render —
// so in-progress local edits aren't clobbered by an unrelated re-render or
// refetch of the same entity.
export function useSeededState<TValue>(
  seedKey: string | undefined,
  computeValue: () => TValue,
  fallback: TValue,
): [TValue, Dispatch<SetStateAction<TValue>>] {
  const [value, setValue] = useState<TValue>(
    seedKey !== undefined ? computeValue() : fallback,
  );
  const seededKeyRef = useRef<string | null>(
    seedKey !== undefined ? seedKey : null,
  );
  useEffect(() => {
    if (seedKey === undefined || seededKeyRef.current === seedKey) return;
    setValue(computeValue());
    seededKeyRef.current = seedKey;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seedKey]);
  return [value, setValue];
}
