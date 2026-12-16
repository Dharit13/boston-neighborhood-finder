import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/gallery/Artwork";
import MovingChecklist from "@/components/moving/MovingChecklist";
import SaveButton from "@/components/saved/SaveButton";
import s from "@/components/moving/Moving.module.css";

export const metadata: Metadata = {
  title: "Moving to Boston — A local relocation checklist",
  description: "Track the steps for a move to Greater Boston, from rental costs and moving truck permits to utilities, resident parking and library cards.",
};

const photo = "/images/neighborhoods/beacon-hill.jpg";

function KeyTag() {
  return (
    <svg className={s.keyTag} aria-hidden="true" viewBox="0 0 120 174" fill="none" stroke="currentColor" strokeWidth="3.5">
      <circle cx="60" cy="26" r="22" strokeWidth="6" />
      <circle cx="60" cy="26" r="22" stroke="#fffaf1" strokeWidth="2" />
      <path d="M50 32Q60 21 70 32L113 89Q121 100 113 110L70 165Q60 176 50 165L7 110Q-1 100 7 89Z" fill="#ff8d55" />
      <path d="M54 39Q60 32 66 39L107 93Q112 100 107 106L66 158Q60 165 54 158L13 106Q8 100 13 93Z" strokeWidth="1.5" />
      <circle cx="60" cy="51" r="6" fill="#fffaf1" />
      <path d="M60 48Q80 48 82 26" strokeWidth="6" strokeLinecap="round" />
      <path d="M60 48Q80 48 82 26" strokeWidth="2" strokeLinecap="round" stroke="#fffaf1" />
      <text x="60" y="111" textAnchor="middle" fill="currentColor" stroke="none" fontWeight="800" fontSize="42" letterSpacing="-2">617</text>
      <path d="M60 120v15m-7.5-7.5h15M55 123l10 9m0-9-10 9" strokeWidth="2" />
    </svg>
  );
}

export default function MovingPage() {
  return (
    <main id="moving" className={s.page}>
      <header className={s.cover}>
        <div>
          <h1>Moving to<br /> Boston</h1>
          <p>Check rental costs, reserve a spot for the truck and get your utilities running before you unpack.</p>
          <div className={s.actions}>
            <a href="#checklist">Go to checklist <Icon name="south" size={20} /></a>
            <SaveButton item={{ id: "guide:moving", title: "Moving to Boston", href: "/moving", category: "Guide", image: photo }} />
          </div>
        </div>
        <figure className={s.photo}>
          <Image src={photo} width={1920} height={1282} alt="Brick row houses and a cobbled street in Beacon Hill" sizes="(max-width: 700px) 88vw, 42vw" preload />
          <figcaption><Icon name="pin" size={16} /> Beacon Hill</figcaption>
          <KeyTag />
        </figure>
      </header>
      <MovingChecklist />
      <footer className={s.footer}>
        <h2>Get to know Boston</h2>
        <nav aria-label="More local guides">
          <Link href="/education">Schools &amp; colleges <Icon name="right" size={19} /></Link>
          <Link href="/care">Find care <Icon name="right" size={19} /></Link>
          <Link href="/resources">City services <Icon name="right" size={19} /></Link>
          <Link href="/weekend">Plan a weekend <Icon name="right" size={19} /></Link>
        </nav>
      </footer>
    </main>
  );
}
