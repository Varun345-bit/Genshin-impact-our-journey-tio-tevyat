/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Title from "./Title";
import Cutscene from "./Cutscene";
import { regions } from "./data/regions";

const shades = [
  { id: "istaroth", name: "Istaroth", domain: "Time", color: "#fde68a",
    text: "The Ruler of Time, also called Tokoyo Ookami and Kairos.",
    more: ["Mondstadt once worshipped her beside Barbatos, and her blessing helped the small wind spirit rise.", "When Enkanomiya sank into darkness, she was the one power that still answered its people.", "Her memory survives in the phrase “the winds of time”."] },
  { id: "ronova", name: "Ronova", domain: "Death", color: "#fca5a5",
    text: "The Ruler of Death, who watches through a crimson rift filled with eyes.",
    more: ["She had the Lord of the Night found the Night Kingdom to repair Natlan’s Ley Lines, and was censured for overstepping.", "The first Pyro Archon borrowed her power, at a price paid in lives.", "During the Cataclysm she cursed pure-blooded Khaenri’ahns with immortality."] },
  { id: "naberius", name: "Naberius", domain: "Life", color: "#93c5fd",
    text: "The Ruler of Life, who shaped plants, animals and humankind.",
    more: ["After the Hydro Dragon lost its throne, she created Egeria as the new heart of the sea.", "Her heart later lay hidden until Rhinedottir found it and consumed it, joining the two beings."] },
  { id: "asmoday", name: "Asmoday", domain: "Space", color: "#fdba74",
    text: "The Sustainer of Heavenly Principles, who barred the twins’ way.",
    more: ["When the twins tried to leave Teyvat, she trapped them in crimson cubes.", "The Traveler slept for five hundred years and woke with their powers sealed and their sibling gone.", "Where she is now is unknown."] },
];
// [title, text, who is still shown: both, aether, or awake]
const history = [
  ["The dragon age", "Seven elemental Sovereigns rule Teyvat.", "both"],
  ["The heavens arrive", "The Primordial One and its Shades defeat the dragons and reshape the world for humanity.", "both"],
  ["Heaven's rules", "Celestia watches over humankind. When a civilization oversteps, divine nails fall from the sky.", "both"],
  ["The Archon War", "Gods fight for seven seats granted by Celestia. The winners become the Archons.", "both"],
  ["The Cataclysm", "Khaenri'ah falls. As the twins try to leave, an unknown god stops them and takes Lumine.", "aether"],
  ["The Traveler wakes", "Some five hundred years later Aether wakes alone, meets Paimon and begins to search.", "awake"],
];

export default function Home() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(ref);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 60, duration: 0.8, scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>(".backdrop").forEach((el) => {
        gsap.fromTo(el, { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } });
      });
    });
    // Each card shrinks and darkens as the next one slides over it.
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".panel .face").slice(0, -1).forEach((face, i) => {
        gsap.to(face, { scale: 0.9, filter: "brightness(0.4)", ease: "none",
          scrollTrigger: { trigger: ".stack", start: () => `top+=${i * innerHeight} top`, end: () => `+=${innerHeight}`, scrub: true, invalidateOnRefresh: true } });
      });
    });
    // The logo appears after the title, and the twins change as history moves.
    ScrollTrigger.create({ trigger: ".cutscene", start: "top 60%", end: "max", toggleClass: { targets: ".logo", className: "show" } });
    const twins = ref.current!.querySelector<HTMLElement>(".twins")!;
    gsap.utils.toArray<HTMLElement>(".history li").forEach((li) => {
      const set = () => { twins.dataset.state = li.dataset.state; };
      ScrollTrigger.create({ trigger: li, start: "top 60%", end: "bottom 60%", onEnter: set, onEnterBack: set });
    });
    return () => { media.revert(); ScrollTrigger.getAll().forEach((t) => t.kill()); };
  }, []);

  return (
    <main className="home" ref={ref}>
      <div className="logo" aria-hidden>GENSHIN<span>IMPACT</span></div>
      <div className="hero"><Title /></div>
      <Cutscene />

      <div className="stack">
        <section className="panel" data-paimon="Those are the Heavenly Principles... Paimon gets shivers!">
          <div className="face">
            <img src="/art/principles.webp" alt="A golden hand beneath a crown, holding seven chess pieces" />
            <div className="words">
              <h2>The Heavenly Principles</h2>
              <p>They rule from Celestia. To win the war against the dragons, they created four Shades.</p>
            </div>
          </div>
        </section>
        {shades.map((x) => (
          <section key={x.id} className="panel" data-paimon={`${x.name}, the Shade of ${x.domain}!`}>
            <div className="face" style={{ "--accent": x.color } as React.CSSProperties}>
              <img src={`/art/${x.id}.webp`} alt={x.name} />
              <div className="words">
                <span className="domain">Shade of {x.domain}</span>
                <h2>{x.name}</h2>
                <p>{x.text}</p>
                <details>
                  <summary>Read her story</summary>
                  <ul>{x.more.map((m) => <li key={m}>{m}</li>)}</ul>
                </details>
              </div>
            </div>
          </section>
        ))}
      </div>

      <section className="history" data-paimon="A very long story... watch the twins!">
        <h2 className="reveal">The history of Teyvat</h2>
        <div className="history-grid">
          <div className="twins" data-state="both">
            <img className="t-aether" src="/art/aether-sleep.webp" alt="Aether asleep" />
            <img className="t-lumine" src="/art/lumine-sleep.webp" alt="Lumine asleep" />
          </div>
          <ol>
            {history.map(([t, d, state]) => <li key={t} data-state={state}><h3>{t}</h3><p>{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section className="nations" data-paimon="Now the journey! Where should we go first?">
        <h2 className="reveal">The journey across Teyvat</h2>
        {regions.map((g) => (
          <Link key={g.slug} href={`/${g.slug}`} className="reveal nation"
            style={{ "--accent": g.color, backgroundImage: g.bg ? `linear-gradient(90deg,#0b1026ee,#0b102600 70%),url(${g.bg})` : undefined } as React.CSSProperties}>
            <h3>{g.name}</h3><span>{g.chapter}</span>
          </Link>
        ))}
        <footer>Fan-made site, not affiliated with HoYoverse.</footer>
      </section>
    </main>
  );
}
