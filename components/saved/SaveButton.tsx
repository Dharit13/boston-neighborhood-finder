"use client";

import { Icon } from "@/components/gallery/Artwork";
import type { BostonItem } from "@/lib/bostonSearch";
import { toggleItem, useIsSaved } from "./collection";
import s from "./SaveButton.module.css";

export default function SaveButton({ item, className, onToggle }: {
  item: BostonItem; className?: string; onToggle?: () => void;
}) {
  const saved = useIsSaved(item.id);
  const label = (saved ? "Unsave " : "Save ") + item.title;
  return <button type="button" data-save-action className={[s.bookmark, className].filter(Boolean).join(" ")}
    aria-pressed={saved} aria-label={label} title={saved ? "Remove from My Boston" : "Save to My Boston"}
    onClick={() => { onToggle?.(); toggleItem(item); }}>
    <Icon name="bookmark" size={20} filled={saved}/>
  </button>;
}
