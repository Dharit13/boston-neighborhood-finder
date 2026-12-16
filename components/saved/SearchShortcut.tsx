"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SearchShortcut() {
  const router = useRouter();
  useEffect(() => {
    function search(event: KeyboardEvent) {
      if ((!event.metaKey && !event.ctrlKey) || event.key.toLowerCase() !== "k" || event.altKey ||
          event.defaultPrevented || event.isComposing || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      const field = document.getElementById("search-boston");
      if (field instanceof HTMLInputElement && location.pathname === "/search") {
        field.focus();
        field.select();
      } else router.push("/search");
    }
    window.addEventListener("keydown", search);
    return () => window.removeEventListener("keydown", search);
  }, [router]);
  return null;
}
