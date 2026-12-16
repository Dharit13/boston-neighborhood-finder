import { useEffect, useRef, type RefObject } from "react";

// After a saved row disappears, keep keyboard navigation at the same position
// in the filtered list. Fall back to the previous row, then the empty action.
export function useRemovalFocus(list: RefObject<HTMLElement | null>, saved: readonly string[]) {
  const removed = useRef<number | null>(null);
  useEffect(() => {
    const index = removed.current;
    if (index === null || !list.current) return;
    removed.current = null;
    const actions = list.current.querySelectorAll<HTMLButtonElement>("[data-save-action]");
    (actions[index] ?? actions[index - 1] ?? list.current.querySelector<HTMLElement>("[data-empty-action]"))?.focus();
  }, [list, saved]);

  return (index: number) => { removed.current = index; };
}
