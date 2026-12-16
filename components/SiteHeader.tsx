"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { mainNavigation, shortcuts } from "@/lib/guideLinks";
import { Brand, Icon } from "./gallery/Artwork";
import s from "./UserMenu.module.css";

type Props = { pathname: string; explore: string; dark?: boolean; children?: ReactNode };

export default function SiteHeader({ pathname, explore, dark = false, children }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [time, setTime] = useState("");
  const current = pathname.startsWith("/neighborhood/") ? explore : pathname;

  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const interval = setInterval(update, 30_000);
    return () => clearInterval(interval);
  }, []);

  function close() {
    setExpanded(false);
    setGroup(null);
  }

  useEffect(() => {
    if (!expanded && !group) return;
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) close();
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [expanded, group]);

  return (
    <header ref={header} className={s.header} data-dark={dark} data-page={pathname}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        if (group) {
          setGroup(null);
          trigger.current?.focus();
        } else if (expanded) {
          setExpanded(false);
          toggle.current?.focus();
        }
      }}>
      {pathname === "/" ? <a className="skip-content" href="#discover">Skip to city guides</a> :
        <button type="button" className="skip-content" onClick={() => {
          const main = document.querySelector("main");
          if (!main) return;
          main.tabIndex = -1;
          main.focus({ preventScroll: true });
          main.scrollIntoView?.({ block: "start" });
        }}>Skip to main content</button>}
      <div className={s.bar}>
        <Link aria-label="Greater Boston" className={s.brand} href="/" onClick={close}><Brand /></Link>
        {time && <span className={s.time}>BOS {time}</span>}
        <button ref={toggle} className={s.toggle} aria-expanded={expanded} aria-controls="site-links"
          aria-label={expanded ? "Close navigation" : "Open navigation"}
          onClick={event => { event.currentTarget.focus(); setGroup(null); setExpanded(!expanded); }}>
          {expanded ? <Icon name="close" size={21} /> :
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeLinecap="round" strokeWidth="1.7" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" /></svg>}
        </button>
        <nav id="site-links" aria-label="Main" className={s.links} data-open={expanded}>
          {mainNavigation(explore).map(item => {
            if ("href" in item) return (
              <Link key={item.href} href={item.href} onClick={close}
                aria-current={current === item.href ? "page" : undefined}>{item.label}</Link>
            );
            const open = group === item.label;
            const panel = "nav-" + item.label.replaceAll(" ", "-").toLowerCase();
            return (
              <div className={s.group} key={panel}
                onBlur={event => {
                  if (open && !event.currentTarget.contains(event.relatedTarget)) setGroup(null);
                }}>
                <button aria-expanded={open} aria-controls={panel}
                  aria-current={item.links.some(link => link.href === current) ? "location" : undefined}
                  onClick={event => {
                    event.currentTarget.focus();
                    trigger.current = event.currentTarget;
                    setGroup(open ? null : item.label);
                  }}>
                  {item.label}<Icon name="down" size={16} />
                </button>
                <div id={panel} className={s.menu} hidden={!open}>
                  {item.links.map(link => {
                    const external = link.href.startsWith("https://");
                    return (
                      <Link key={link.href} href={link.href} onClick={close} aria-label={link.label}
                        target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}
                        aria-current={pathname === link.href ? "page" : current === link.href ? "location" : undefined}>
                        <Icon name={link.icon} size={21} />
                        <span>{link.label}{external && <Icon name="arrow" size={14} />}<small>{link.title}</small></span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>
        <div className={s.shortcuts}>
          {shortcuts.map(link => <Link key={link.href} href={link.href} aria-label={link.label}
            title={link.label} onClick={close} prefetch={false}
            aria-current={pathname === link.href ? "page" : undefined}>
            <Icon name={link.icon} size={21} filled={link.icon === "bookmark" && pathname === link.href} />
          </Link>)}
        </div>
        {children}
      </div>
    </header>
  );
}
