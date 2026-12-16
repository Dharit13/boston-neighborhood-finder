"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import s from "./Home.module.css";

export default function PhotoTrail({ images }: { images: string[] }) {
  const last = useRef({ x: 0, y: 0, index: 0 });

  function place(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const { x, y, index } = last.current;
    if (Math.hypot(event.clientX - x, event.clientY - y) < 76) return;
    const slot = event.currentTarget.children[index % images.length] as HTMLImageElement;
    const rect = event.currentTarget.getBoundingClientRect();
    const angle = [9, -7, 14, -12, 5, -4][index % 6];
    slot.style.left = event.clientX - rect.x + "px";
    slot.style.top = event.clientY - rect.y + "px";
    slot.getAnimations().forEach(animation => animation.cancel());
    const position = "translate(-50%, -50%) rotate(" + angle + "deg)";
    slot.animate([
      { opacity: 0, transform: position + " scale(.72)" },
      { opacity: 1, transform: position, offset: .16 },
      { opacity: 1, transform: position, offset: .5 },
      { opacity: 0, transform: position + " translateY(48px) scale(.94)" },
    ], { duration: 730, easing: "ease-out" });
    last.current = { x: event.clientX, y: event.clientY, index: index + 1 };
  }

  return (
    <div aria-hidden="true" className={s.trail} onPointerMove={place}>
      {images.map(src => <Image key={src} alt="" src={src} width={180} height={153} sizes="180px"/>)}
    </div>
  );
}
