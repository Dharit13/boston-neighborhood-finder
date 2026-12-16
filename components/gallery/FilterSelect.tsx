"use client";

import { useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Icon } from "./Artwork";
import styles from "./FilterSelect.module.css";

type Option<T> = { value: T; label: string; color?: string; icon?: ReactNode };
type Props<T extends string> = {
  label: string;
  value: T;
  onChange: (value: T) => void;
  display?: ReactNode;
  active?: boolean;
  sortIcon?: boolean;
  appearance?: "paper" | "explore";
} & (
  | { options: readonly Option<T>[]; groups?: never }
  | { groups: readonly { label: string; options: readonly Option<T>[] }[]; options?: never }
);

export default function FilterSelect<T extends string>({
  label, value, options: flatOptions, groups, onChange, display, active, sortIcon, appearance,
}: Props<T>) {
  const options = flatOptions ?? groups.flatMap(group => group.options);
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const search = useRef({ term: "", time: 0 });
  const [highlight, setCursor] = useState<number | null>(null);
  const selected = Math.max(0, options.findIndex(option => option.value === value));
  const cursor = highlight === null || !options.length ? null : options[highlight] ? highlight : selected;
  const open = cursor !== null;

  // Keep the popup clear of scrolling toolbars and viewport edges.
  useLayoutEffect(() => {
    if (!open) return;
    const button = trigger.current!;
    const menu = list.current!;
    // The list is portaled outside the page's font scope.
    menu.style.fontFamily = window.getComputedStyle(button).fontFamily;
    function position() {
      const bounds = button.getBoundingClientRect();
      const above = bounds.top - 16;
      const below = window.innerHeight - bounds.bottom - 16;
      const flip = below < menu.scrollHeight + 2 && above > below;
      const left = Math.min(bounds.left, document.documentElement.clientWidth - menu.offsetWidth - 10);
      menu.style.left = Math.max(10, left) + "px";
      menu.style.maxHeight = Math.max(0, flip ? above : below) + "px";
      menu.style.top = (flip ? bounds.top - menu.offsetHeight - 6 : bounds.bottom + 6) + "px";
    }
    function dismiss(event: PointerEvent) {
      const target = event.target as Node;
      if (!button.contains(target) && !menu.contains(target)) setCursor(null);
    }
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (cursor === null) return;
    const menu = list.current!;
    const item = menu.querySelectorAll<HTMLElement>('[role="option"]')[cursor];
    if (!item) return;
    const bottom = item.offsetTop + item.offsetHeight;
    if (item.offsetTop < menu.scrollTop) menu.scrollTop = item.offsetTop;
    else if (bottom > menu.scrollTop + menu.clientHeight) menu.scrollTop = bottom - menu.clientHeight;
  }, [cursor]);

  function choose(index: number) {
    if (options[index].value !== value) onChange(options[index].value);
    setCursor(null);
  }

  function handleKey(event: KeyboardEvent<HTMLButtonElement>) {
    const { key } = event;
    const last = options.length - 1;
    if (event.ctrlKey || event.metaKey || event.nativeEvent.isComposing) return;
    switch (key) {
      case "Escape":
        if (!open) return;
        setCursor(null);
        break;
      case "Tab":
        if (open) choose(cursor);
        return;
      case " ":
      case "Enter":
        if (open) choose(cursor);
        else setCursor(selected);
        break;
      case "Home": setCursor(0); break;
      case "End": setCursor(last); break;
      case "ArrowUp":
        if (open && event.altKey) choose(cursor);
        else setCursor(open ? Math.max(0, cursor - 1) : selected);
        break;
      case "ArrowDown": setCursor(open ? Math.min(last, cursor + 1) : selected); break;
      default: {
        if (key.length !== 1 || event.altKey) return;
        const now = Date.now();
        const previous = open && now - search.current.time < 600 ? search.current.term : "";
        const letter = key.toLowerCase();
        const term = previous === letter ? letter : previous + letter;
        search.current = { term, time: now };
        const start = term.length === 1 && open ? cursor + 1 : 0;
        for (let offset = 0; offset < options.length; offset++) {
          const index = (start + offset) % options.length;
          const text = options[index].label.toLowerCase().replace(/[$,]/g, "");
          if (text.startsWith(term)) {
            setCursor(index);
            break;
          }
        }
      }
    }
    event.preventDefault();
  }

  function renderOption(option: Option<T>, index: number) {
    return (
      <li key={option.value} id={`${id}-${index}`} role="option" aria-selected={value === option.value}
        data-highlighted={cursor === index} onMouseMove={() => setCursor(index)}
        onClick={() => choose(index)}>
        {option.icon}
        {option.color && <span className={styles.dot} style={{ backgroundColor: option.color }} />}
        {option.label}
        {option.value === value && <svg className={styles.check} viewBox="0 0 16 16" aria-hidden="true" width="16" height="16">
          <path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>}
      </li>
    );
  }

  return (
    <>
      <button type="button" role="combobox" ref={trigger} disabled={!options.length}
        className={styles.trigger} data-active={active} data-appearance={appearance} aria-label={label} aria-expanded={open}
        aria-controls={open ? id : undefined} aria-haspopup="listbox"
        aria-activedescendant={open ? `${id}-${cursor}` : undefined}
        onClick={() => {
          trigger.current?.focus({ preventScroll: true });
          setCursor(open ? null : selected);
        }}
        onBlur={() => setCursor(null)} onKeyDown={handleKey}>
        {sortIcon && <Icon name="sort" size={15} />}
        {options[selected]?.value === value && options[selected]?.icon}
        {display ?? options[selected]?.label}
        <Icon name="down" size={14} />
      </button>
      {open && createPortal(
        <ul id={id} role="listbox" aria-label={label} ref={list} className={styles.list} data-appearance={appearance}
          data-grouped={groups ? true : undefined} onMouseDown={event => event.preventDefault()}>
          {groups ? groups.map(group => (
            <li role="presentation" key={group.label}>
              <div className={styles.groupTitle} aria-hidden="true">{group.label}</div>
              <ul role="group" aria-label={group.label}>
                {group.options.map(option => renderOption(option, options.indexOf(option)))}
              </ul>
            </li>
          )) : options.map(renderOption)}
        </ul>, document.body,
      )}
    </>
  );
}
