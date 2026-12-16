import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getUser } from "@/lib/supabase/server";
import { guideGroups } from "@/lib/guideLinks";
import { Icon } from "@/components/gallery/Artwork";
import { AccountMenu } from "@/components/UserMenu";
import SiteHeader from "@/components/SiteHeader";
import PhotoRibbon from "@/components/home/PhotoRibbon";
import CityBrief from "@/components/home/CityBrief";
import NeighborhoodLoop from "@/components/home/NeighborhoodLoop";
import { photos } from "@/components/home/photos";
import s from "@/components/home/Home.module.css";

const stories = [
  { heading: "City Guide", href: "/guide", color: "#d9f577", image: "guide/gardner.webp", inset: "guide/duck.webp",
    caption: "Fenway", place: "/neighborhood/fenway-kenmore", text: "Catch a free museum night, book a library pass or take a duck boat onto the Charles." },
  { heading: "Where to go", href: "/where-to-go", color: "#ffb8cd", image: "where/shopping.webp", inset: "where/coffee.webp",
    caption: "Back Bay", place: "/neighborhood/back-bay", text: "Find a morning run club, a table for two or a show after dinner." },
  { heading: "Neighborhoods", href: "", color: "#ff9066", image: "neighborhoods/beacon-hill.jpg", inset: "neighborhoods/back-bay.jpg",
    caption: "Beacon Hill", place: "/neighborhood/beacon-hill", text: "Compare rent, transit and the walk to the nearest station across all 44 areas." },
  { heading: "The Scene", href: "/scene", color: "#bcb0ff", image: "where/concerts.webp", inset: "neighborhoods/north-end.jpg",
    caption: "Symphony Hall", place: "/where-to-go#concerts", text: "Browse gigs, dig through vintage racks and take a local’s walk through the North End." },
];

export default async function Home() {
  const user = await getUser();
  const explore = user ? "/dashboard" : "/sign-in";
  return (
    <div className={s.home} id="home">
      <SiteHeader pathname="/" explore={explore}>
        <Link className={s.match} href="/matchmaker">Find my match <span><Icon name="arrow" size={19}/></span></Link>
        {user?.email && <AccountMenu email={user.email} />}
      </SiteHeader>
      <main>
        <PhotoRibbon images={photos.map(({ src, label, href }) => ({ src, label, href }))} />
        <section className={s.discover} id="discover" tabIndex={-1} aria-label="Explore the city">
          <CityBrief />
          {stories.map(({ heading, color, href, image, inset, caption, place, text }, i) =>
            <article className={s.postcard} key={heading}
              style={{ "--tone": color, "--turn": [1.1, -1.2, 1, -.8][i] + "deg", "--n": i } as CSSProperties}>
              <Link className={s.photo} href={place} prefetch={false}>
                <Image src={"/images/" + image} alt="" fill sizes="(max-width: 680px) 90vw, 56vw"/>
                <span><Icon name="pin" size={15}/>{caption}<Icon name="arrow" size={14}/></span>
              </Link>
              <Link className={s.story} href={href || explore}>
                <div className={s.index}>0{i + 1}<Image alt="" src={"/images/" + inset} width={90} height={105}/></div>
                <div><h2>{heading}</h2><p>{text}</p></div>
                <span className={s.open}>Explore <Icon name="arrow" size={23}/></span>
              </Link>
            </article>
          )}
        </section>
      </main>
      <footer className={s.footer}>
        <nav aria-label="All guides">
          {guideGroups.map(group => (
            <div key={group.label}><h2>{group.label}</h2>
              {group.links.map(item => <Link href={item.href} key={item.href}>{item.label}<Icon name="arrow" size={17}/></Link>)}
            </div>
          ))}
        </nav>
        <NeighborhoodLoop explore={explore} images={photos.filter((_, i) => i % 5 === 0).map(photo => photo.src)}/>
        <div className={s.footline}>
          <details><summary>Photo credits</summary><div className={s.credits}>
            <p>Photos are cropped for the ribbon. Food and nightlife photos illustrate their categories.</p>
            {photos.map(({label, src, credit}) => (
              <p key={src}><a href={credit.source}>{label}</a> by {credit.author} · <a href={credit.licenseUrl}>{credit.license}</a></p>
            ))}
          </div></details>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
