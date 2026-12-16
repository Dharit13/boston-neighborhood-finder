"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type PointerEvent } from "react";
import { Icon } from "@/components/gallery/Artwork";
import { frameCount, ribbonFrame } from "./ribbon";
import s from "./Home.module.css";

const preference = () => window.matchMedia("(prefers-reduced-motion: reduce)");
function trackMotion(change: () => void) {
  const media = preference();
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}

type RibbonPhoto = { src: string; label: string; href: string };

export default function PhotoRibbon({ images }: { images: RibbonPhoto[] }) {
  const scene = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const playhead = useRef(0);
  const speed = useRef(0);
  const drag = useRef<{ id: number; x: number; y: number; time: number } | null>(null);
  const dragged = useRef(false);
  const [hint, setHint] = useState<{ label: string; x: number; y: number } | null>(null);
  const [stopped, setStopped] = useState<boolean | null>(null);
  const reduced = useSyncExternalStore(trackMotion, () => preference().matches, () => true);
  const paused = stopped ?? reduced;
  const still = paused || hint !== null;

  useEffect(() => {
    const surface = scene.current!;
    const cards = Array.from(strip.current!.children) as HTMLElement[];
    const motion = preference();
    let visible = true, raf = 0, last = 0, priorScroll = window.scrollY;
    let scrollImpulse = 0;
    function draw() {
      cards.forEach((card, i) => {
        const style = ribbonFrame(i + playhead.current);
        card.style.transform = style.transform;
        card.style.zIndex = String(style.zIndex);
        card.style.opacity = String(style.opacity);
      });
    }
    function frame(time: number) {
      raf = 0;
      const dt = Math.min(.045, (time - (last || time)) / 1000);
      last = time;
      if (!drag.current && !still) {
        playhead.current = (playhead.current + dt * (.42 + speed.current + scrollImpulse)) % frameCount;
        speed.current *= Math.exp(-4.1 * dt);
        scrollImpulse *= Math.exp(-5 * dt);
      }
      draw();
      if (visible && (!still || drag.current)) raf = requestAnimationFrame(frame);
    }
    function wake() {
      if (!raf && visible) { last = 0; raf = requestAnimationFrame(frame); }
    }
    function scroll() {
      const y = window.scrollY;
      if (visible && !still && !motion.matches) {
        scrollImpulse = Math.min(6, Math.max(-6, scrollImpulse + (y - priorScroll) * .015));
      }
      priorScroll = y;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    const clearHint = () => setHint(null);
    observer.observe(surface);
    surface.addEventListener("pointerdown", wake);
    surface.addEventListener("keydown", wake);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", clearHint);
    wake();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", clearHint);
      surface.removeEventListener("pointerdown", wake);
      surface.removeEventListener("keydown", wake);
    };
  }, [still]);

  function identify(link: HTMLAnchorElement, label: string) {
    if (drag.current) return;
    const bounds = link.getBoundingClientRect();
    const surface = scene.current!.getBoundingClientRect();
    setHint({ label, x: bounds.left + bounds.width / 2 - surface.left,
      y: bounds.top - surface.top < 50 ? bounds.bottom - surface.top + 31 : bounds.top - surface.top - 25 });
  }

  function start(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    // Capture on the link itself so a tap still reaches the original photo.
    const target = e.target instanceof HTMLAnchorElement ? e.target : e.currentTarget;
    target.setPointerCapture(e.pointerId);
    dragged.current = false;
    speed.current = 0;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp };
  }
  function pull(e: PointerEvent<HTMLDivElement>) {
    const p = drag.current;
    if (!p || p.id !== e.pointerId) return;
    if (!dragged.current) {
      if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 7) return;
      dragged.current = true;
      setHint(null);
    }
    const distance = (e.clientX - p.x) - (e.clientY - p.y) * .55;
    const change = distance / Math.max(48, e.currentTarget.clientWidth * .085);
    playhead.current += change;
    speed.current = reduced ? 0 : Math.min(11, Math.max(-11, change * 900 / Math.max(12, e.timeStamp - p.time)));
    drag.current = { id: p.id, x: e.clientX, y: e.clientY, time: e.timeStamp };
  }
  function release(e: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== e.pointerId) return;
    if (e.timeStamp - drag.current.time > 90) speed.current = 0;
    drag.current = null;
  }

  return (
    <section className={s.hero} aria-label="Greater Boston">
      <div className={s.base}>
        <p>Where to live, eat and explore<br/> in Greater Boston.</p>
        <div className={s.motion}>
          <span><Icon name="left" size={15} /><Icon name="right" size={15} />Drag or pick a photo</span>
          <button type="button" aria-label={paused ? "Play photo ribbon" : "Pause photo ribbon"}
            onClick={() => { speed.current = 0; setStopped(!paused); }}>
            <svg aria-hidden="true" viewBox="0 0 20 20" width="15" height="15" fill="currentColor">
              <path d={paused ? "M5 2v16l13-8z" : "M5 3h3v14H5zm7 0h3v14h-3z"} />
            </svg>
          </button>
        </div>
        <a href="#discover">Explore the city <span><Icon name="south" size={19}/></span></a>
      </div>
      <div className={s.stage} ref={scene} onPointerDown={start} onPointerMove={pull}
        onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}
        role="group" tabIndex={0} aria-label="Boston photo ribbon. Choose a photo to visit, drag or use the arrow keys."
        onClickCapture={event => {
          if (dragged.current && event.detail > 0) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        onKeyDown={event => {
          if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            setHint(null);
            playhead.current += event.key === "ArrowRight" ? 1 : -1;
            speed.current = 0;
          }
        }}>
        <div className={s.loop}>
          <h1 aria-label="Boston">boston</h1>
          <div ref={strip}>
            {images.map(({ src, href, label }, i) => (
              <Link key={src} href={href} prefetch={false} draggable={false} aria-label={label}
                className={s.print} style={ribbonFrame(i)}
                onPointerEnter={event => {
                  if (event.pointerType !== "touch") identify(event.currentTarget, label);
                }}
                onPointerLeave={() => setHint(null)}
                onFocus={event => {
                  if (event.currentTarget.matches(":focus-visible")) identify(event.currentTarget, label);
                }}
                onBlur={() => setHint(null)}>
                <Image src={src} alt="" fill sizes="180px" loading="eager" draggable={false} />
              </Link>
            ))}
          </div>
        </div>
        {hint && <span className={s.hint} aria-hidden="true"
          style={{ left: `clamp(125px, ${hint.x}px, 100% - 125px)`, top: hint.y }}>
          {hint.label}<Icon name="arrow" size={16}/>
        </span>}
      </div>
    </section>
  );
}
