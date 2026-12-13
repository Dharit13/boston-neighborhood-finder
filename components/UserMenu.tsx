"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

interface Props {
  email: string;
}

export default function UserMenu({ email }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [bostonTime, setBostonTime] = useState<string>("");
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/New_York",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setBostonTime(formatted);
      } catch {
        setBostonTime("");
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (
        menuRef.current &&
        e.target instanceof Node &&
        !menuRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    return () => document.removeEventListener("mousedown", onMouseDown);
  }, []);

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

  const navItems = [
    { href: "/", label: "Matchmaker" },
    { href: "/results", label: "Shortlist & Map" },
    { href: "/dashboard", label: "Index (44)" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#EAEAEA]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 h-[60px] flex items-center justify-between gap-6">
        {/* Halvor Minimalist Wordmark + Live Local Time */}
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-[17px] font-semibold tracking-[-0.03em] text-[#111111]"
          >
            Greater Boston
          </Link>
          {bostonTime && (
            <span className="hidden lg:inline-flex items-center gap-1.5 font-mono text-[11px] text-[#767676]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              BOS {bostonTime}
            </span>
          )}
        </div>

        {/* Clean Halvor Navigation */}
        <nav className="flex items-center gap-6 sm:gap-8 h-full">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href === "/dashboard" &&
                pathname.startsWith("/neighborhood/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative h-full flex items-center text-[13px] font-medium transition-colors ${
                  active
                    ? "text-[#111111]"
                    : "text-[#767676] hover:text-[#111111]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#111111]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Direct Official MBTA.com Link + Account */}
        <div className="flex items-center gap-3">
          <a
            href="https://www.mbta.com/schedules/subway"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#E5E5E5] hover:border-[#111111] text-xs font-medium text-[#111111] transition-colors"
            title="Official MBTA Schedules, Fares & System Map"
          >
            <span className="w-4 h-4 rounded-full bg-[#111111] text-white text-[9px] font-bold flex items-center justify-center">
              T
            </span>
            <span className="hidden sm:inline">MBTA.com</span>
            <span className="text-[#767676]">↗</span>
          </a>

          {email && (
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="h-8 px-3 rounded-full border border-[#E5E5E5] bg-white hover:border-[#111111] text-xs font-medium text-[#111111] transition-colors"
              >
                {email.split("@")[0]}
              </button>
              {open && (
                <div className="absolute right-0 mt-2 w-52 rounded-xl bg-white border border-[#E5E5E5] shadow-lg py-1.5 z-50">
                  <div className="px-3.5 py-2 border-b border-[#F2F2F2]">
                    <p className="text-[11px] text-[#767676]">Signed in</p>
                    <p className="text-xs font-medium text-[#111111] truncate">
                      {email}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={signOut}
                    disabled={signingOut}
                    className="w-full text-left px-3.5 py-2 text-xs font-medium text-[#B42318] hover:bg-[#F7F7F7]"
                  >
                    {signingOut ? "Signing out…" : "Sign out"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
