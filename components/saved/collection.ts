"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { BostonItem } from "@/lib/bostonSearch";

// Keep the original list formats so existing bookmarks work in both directions.
const lists = { area: "saved", where: "where-to-go", team: "cheering", resource: "resources", scene: "scene" };
type Scope = keyof typeof lists;
const keys = [...Object.values(lists), "collection", "plans"];
const prefix = "greater-boston:";
const session = new Map<string, string>();
const changed = "greater-boston:collection-change";

function read(key: string) {
  if (session.has(key)) return session.get(key)!;
  try { return localStorage.getItem(prefix + key) ?? "[]"; } catch { return "[]"; }
}

function write(key: string, entries: unknown[]) {
  const raw = JSON.stringify(entries);
  try {
    localStorage.setItem(prefix + key, raw);
    session.delete(key);
  } catch { session.set(key, raw); }
  window.dispatchEvent(new Event(changed));
  return !session.has(key);
}

function array(raw: string): unknown[] {
  try {
    const value: unknown = JSON.parse(raw);
    if (Array.isArray(value)) return value;
  } catch { /* A damaged list should not hide the other lists. */ }
  return [];
}

function ids(raw: string) {
  return array(raw).filter((id): id is string => typeof id === "string");
}

function plans(raw: string): BostonItem[] {
  return array(raw).flatMap(value => {
    if (!value || typeof value !== "object") return [];
    const plan = value as Partial<BostonItem>;
    if (typeof plan.id !== "string" || !plan.id.startsWith("weekend:") ||
        typeof plan.title !== "string" || typeof plan.href !== "string" ||
        !/^\/weekend(?:\?|$)/.test(plan.href)) return [];
    return [{ id: plan.id, href: plan.href, title: plan.title, category: "Weekend plan",
      detail: typeof plan.detail === "string" ? plan.detail : undefined,
      image: typeof plan.image === "string" && plan.image.startsWith("/images/") ? plan.image : undefined }];
  });
}

function subscribe(update: () => void) {
  window.addEventListener(changed, update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener(changed, update);
    window.removeEventListener("storage", update);
  };
}

function address(fullId: string) {
  const scope = fullId.split(":", 1)[0];
  if (scope === "weekend") return { key: "plans", id: fullId };
  return Object.hasOwn(lists, scope)
    ? { key: lists[scope as Scope], id: fullId.slice(scope.length + 1) }
    : { key: "collection", id: fullId };
}

export function useIsSaved(fullId: string) {
  const { key, id } = address(fullId);
  const raw = useSyncExternalStore(subscribe, () => read(key), () => "[]");
  return useMemo(() => key === "plans" ? plans(raw).some(plan => plan.id === id) : ids(raw).includes(id), [raw, key, id]);
}

export function toggleItem(item: Pick<BostonItem, "id"> | BostonItem) {
  const { key, id } = address(item.id);
  if (key === "plans" && "href" in item) {
    const saved = plans(read("plans"));
    return write("plans", saved.some(p => p.id === item.id) ? saved.filter(p => p.id !== item.id) : [item, ...saved]);
  }
  const saved = ids(read(key));
  return write(key, saved.includes(id) ? saved.filter(value => value !== id) : [id, ...saved]);
}

export function useSavedIds(scope: Scope) {
  const raw = useSyncExternalStore(subscribe, () => read(lists[scope]), () => "[]");
  return useMemo(() => ids(raw), [raw]);
}

const snapshot = () => JSON.stringify(keys.map(read));
export function useCollection() {
  const raw = useSyncExternalStore(subscribe, snapshot, () => "");
  return useMemo(() => {
    const data: string[] = raw ? JSON.parse(raw) : [];
    const saved = new Set(ids(data[keys.indexOf("collection")] ?? "[]"));
    Object.entries(lists).forEach(([scope, key]) => {
      for (const id of ids(data[keys.indexOf(key)] ?? "[]")) saved.add(scope + ":" + id);
    });
    return { ids: saved, plans: plans(data[keys.indexOf("plans")] ?? "[]"), ready: !!raw, temporary: session.size > 0 };
  }, [raw]);
}
