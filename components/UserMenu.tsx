"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import SiteHeader from "./SiteHeader";
import { createClient } from "@/lib/supabase/client";

interface Props {
  email: string;
}

export function AccountMenu({ email, dark = false }: Props & { dark?: boolean }) {
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onMouseDown = (e: MouseEvent) => {
      if (e.target instanceof Node && !menuRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!email) return null;

  const signOut = async () => {
    if (signingOut) return;
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch (err) {
      console.error("[UserMenu] signOut failed", err);
    }
    window.location.href = "/sign-in";
  };

  return (
    <div
      ref={menuRef}
      className="relative min-w-0"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={`block cursor-pointer truncate px-3 font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
          dark
            ? "h-9 max-w-[110px] rounded-[9px] bg-[#242424] text-sm text-white hover:bg-[#333] focus-visible:outline-white"
            : "h-8 rounded-full border border-[#E5E5E5] bg-white text-xs text-[#111111] hover:border-[#111111] focus-visible:outline-black"
        }`}
      >
        {email.split("@")[0]}
      </button>
      {open && (
        <div
          className={`absolute right-0 z-50 mt-2 w-52 max-w-[calc(100vw-2rem)] rounded-xl border py-1.5 shadow-lg ${
            dark
              ? "border-white/10 bg-[#242424] text-white"
              : "border-[#E5E5E5] bg-white text-[#111111]"
          }`}
        >
          <div className={`border-b px-3.5 py-2 ${dark ? "border-white/10" : "border-[#F2F2F2]"}`}>
            <p className={`text-[11px] ${dark ? "text-neutral-300" : "text-[#767676]"}`}>
              Signed in
            </p>
            <p className="truncate text-xs font-medium">{email}</p>
          </div>
          <button
            type="button"
            onClick={signOut}
            disabled={signingOut}
            className={`w-full cursor-pointer px-3.5 py-2 text-left text-xs font-medium focus-visible:outline-2 focus-visible:-outline-offset-2 ${
              dark
                ? "text-red-300 hover:bg-white/5 focus-visible:outline-white"
                : "text-[#B42318] hover:bg-[#F7F7F7] focus-visible:outline-black"
            }`}
          >
            {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      )}
    </div>
  );
}

export default function UserMenu({ email, guest = false }: Props & { guest?: boolean }) {
  const pathname = usePathname();
  if (["/", "/dashboard", "/scene", "/sign-in", "/auth/callback"].includes(pathname)) return null;
  const dark = ["/matchmaker", "/guide", "/where-to-go", "/care", "/education"].includes(pathname) || pathname.startsWith("/neighborhood/");
  return (
    <SiteHeader key={pathname} pathname={pathname} explore={guest ? "/sign-in" : "/dashboard"} dark={dark}>
      <AccountMenu email={email} dark={dark} />
    </SiteHeader>
  );
}
