/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Intro from "./Intro";
import { regions } from "./data/regions";
import { history } from "./data/history";

const deeds = [
  ["Conquered", "Came from the sea of stars, took the world from the dragons and the Seven Sovereigns, and remade it."],
  ["Made the law", "Wrote the rules of Teyvat, including a fate that its natives cannot escape."],
  ["Gave power", "Created Visions, and after the War of Funerary Flame, the Gnoses and the Seven Archons."],
  ["Punished", "Cast down Celestial Nails against corruption, forbidden knowledge and defiant civilizations."],
  ["Fell silent", "Wounded by Nibelung and later cursed, they slept for five hundred years after the Cataclysm."],
  ["Awoke", "Anastasya fired an arrow at Celestia to slay them, and they stirred."],
];

const shades = [
  { id: "istaroth", name: "Istaroth", domain: "Time", color: "#fde68a", epithet: "She remembers all, and lets all be forgotten",
    text: "Ruler of Time, also called Tokoyo Ookami and Kairos. To her every life is equal, and she is forever looking for ways to pass the time.",
    more: ["She sometimes changes the course of history, often in favor of gods and mortals. Whether from kindness or boredom is unclear.", "Mondstadt, Enkanomiya, Arcadia and Hyperborea have worshipped her.", "When Enkanomiya sank into darkness, she was the one power that still answered.", "Today she is nearly forgotten, surviving in the phrase “the winds of time”."] },
  { id: "ronova", name: "Ronova", domain: "Death", color: "#fca5a5", epithet: "Before her, death takes whatever shape she chooses",
    text: "Ruler of Death. She can define how anything in Teyvat dies, or deny death altogether, and watches through a crimson rift of six eyes.",
    more: ["She once sang with the angels, then grew curious about mortal lives and deaths.", "Out of love and to make amends, she helped Natlan set its rules and guided the Lord of the Night in founding the Night Kingdom.", "The Heavenly Principles censured her for overstepping, and she grew indifferent.", "She cursed the pure-blooded Khaenri’ahns with immortality."] },
  { id: "naberius", name: "Naberius", domain: "Life", color: "#93c5fd", epithet: "Her compassion was revered from Hyperborea to Sal Vindagnyr",
    text: "Ruler of Life, who shaped plants, animals and humankind.",
    more: ["After the Hydro Dragon lost its throne, she created Egeria as the new heart of the sea.", "Rhinedottir devoured her heart, and Naberius lost her freedom to act.", "Her consciousness remains, disapproving of how Rhinedottir uses her power.", "She has no body now, but her shadow still follows Rhinedottir’s."] },
  { id: "asmoday", name: "Asmoday", domain: "Space", color: "#fdba74", epithet: "The Sustainer who turned against heaven",
    text: "Ruler of Space. She barred the twins’ way, and later became the only Shade to openly oppose her creator.",
    more: ["In her Temple of Space she preserved pieces of fallen civilizations.", "During the Cataclysm she trapped the twins in crimson cubes and kept one of them in the temple.", "She later abandoned the temple and defected from Celestia to the Traveler’s sibling.", "Her authority was revoked, but she kept part of it to help the sibling build a new world."] },
];

// Change this to "portal", "slash" or "none".
const CARD_EFFECT: "portal" | "slash" | "none" = "portal";
const effects = {
  portal: ["circle(12% at 50% 40%)", "circle(150% at 50% 40%)"],
  slash: ["polygon(0% 45%, 100% 0%, 100% 0%, 0% 45%)", "polygon(0% 0%, 100% 0%, 100% 145%, 0% 190%)"],
};

export default function Home() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    const card = () => ref.current!.querySelector<HTMLElement>(".panel")!.offsetHeight;
    // Scroll distance per card: its height plus the pause set in globals.css.
    const step = () => card() + parseFloat(getComputedStyle(ref.current!.querySelector(".panel")!).marginBottom);
    const media = gsap.matchMedia(ref);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
        gsap.from(el, { opacity: 0, y: 60, duration: 0.8, scrollTrigger: { trigger: el, start: "top 85%" } });
      });
      gsap.utils.toArray<HTMLElement>(".backdrop").forEach((el) => {
        gsap.fromTo(el, { yPercent: -10 }, { yPercent: 10, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } });
      });
    });
    // How each new card arrives. The card underneath stays fully visible.
    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (CARD_EFFECT === "none") return;
      const [from, to] = effects[CARD_EFFECT];
      gsap.utils.toArray<HTMLElement>(".panel .face").slice(1).forEach((face, i) => {
        gsap.fromTo(face, { clipPath: from }, { clipPath: to, ease: "none",
          scrollTrigger: { trigger: ".stack", start: () => `top+=${(i + 1) * step() - card()} top`, end: () => `+=${card()}`, scrub: true, invalidateOnRefresh: true } });
      });
    });
    // Text rises into place when its card comes into view.
    const shown = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("seen")),
      { threshold: 0.6 },
    );
    ref.current!.querySelectorAll(".panel").forEach((el) => shown.observe(el));
    // The logo appears after the title, and the twins change as history moves.
    ScrollTrigger.create({ trigger: ".intro", start: "15% top", end: "max", toggleClass: { targets: ".logo", className: "show" } });
    const twins = ref.current!.querySelector<HTMLElement>(".twins")!;
    gsap.utils.toArray<HTMLElement>(".history ol > li").forEach((li) => {
      const set = () => {
        twins.dataset.state = li.dataset.state;
        li.parentElement!.closest<HTMLElement>(".history")!.style.setProperty("--era", li.dataset.color!);
      };
      ScrollTrigger.create({ trigger: li, start: "top 60%", end: "bottom 60%", onEnter: set, onEnterBack: set });
    });
    return () => { shown.disconnect(); media.revert(); ScrollTrigger.getAll().forEach((t) => t.kill()); };
  }, []);

  return (
    <main className="home" ref={ref}>
      <div className="logo" aria-hidden>GENSHIN<span>IMPACT</span></div>
      <Intro />

      <div className="stack">
        <section className="panel heaven" data-paimon="Those are the Heavenly Principles... Paimon gets shivers!">
          <div className="face">
            <img src="/art/principles.webp" alt="A golden hand beneath a crown, holding seven chess pieces" />
            <div className="rays" />
            <div className="crown">
              <span className="rise">The First Descender</span>
              <h2 className="rise">The Heavenly Principles</h2>
              <p className="rise">Makers of the world as Teyvat knows it. They claim to love humanity, and call that love a curse.</p>
            </div>
          </div>
        </section>
        <section className="panel heaven" data-paimon="Look at everything they did...">
          <div className="face">
            <img className="dim" src="/art/principles.webp" alt="" />
            <div className="crown">
              <h2 className="rise">What heaven has done</h2>
              <ol className="deeds">
                {deeds.map(([t, d]) => <li key={t} className="rise"><h3>{t}</h3>{d}</li>)}
              </ol>
              <p className="rise">To create them was not enough. To win their war, they made four shining Shades of themselves.</p>
            </div>
          </div>
        </section>
        {shades.map((x) => (
          <section key={x.id} className="panel" data-paimon={`${x.name}, the Shade of ${x.domain}!`}>
            <div className="face" style={{ "--accent": x.color } as React.CSSProperties}>
              <img src={`/art/${x.id}.webp`} alt={x.name} />
              <span className="mark" aria-hidden>{x.domain}</span>
              <div className="words">
                <span className="domain">Shade of {x.domain}</span>
                <h2 className="rise">{x.name}</h2>
                <p className="epithet rise">{x.epithet}</p>
                <p className="rise">{x.text}</p>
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
            {history.map((h, n) => (
              <li key={h.title} data-state={h.who} data-color={h.color} className="reveal" style={{ "--c": h.color } as React.CSSProperties}>
                <div className="era-art" style={{ backgroundImage: `url(/art/${h.art}.webp)` }}>
                  <b>{n + 1}</b><span>{h.when}</span>
                </div>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
                <ul>{h.points.map((x) => <li key={x}>{x}</li>)}</ul>
                {h.nations && (
                  <div className="era-nations">
                    {h.nations.map(([slug, line]) => (
                      <Link key={slug} href={`/${slug}`}>
                        <img src={`/nations/${slug}.png`} alt={slug} />
                        <small>{line}</small>
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="nations" data-paimon="Now the journey! Where should we go first?">
        <h2 className="reveal">The journey across Teyvat</h2>
        {regions.map((g) => (
          <Link key={g.slug} href={`/${g.slug}`} className="reveal nation"
            style={{ "--accent": g.color, backgroundImage: g.bg ? `linear-gradient(90deg,#0b1026ee,#0b102600 70%),url(${g.bg})` : undefined } as React.CSSProperties}>
            <img className="emblem" src={`/nations/${g.slug}.png`} alt="" />
            <h3>{g.name}</h3><span>{g.chapter}</span>
          </Link>
        ))}
        <footer>Fan-made site, not affiliated with HoYoverse. Nation artwork © HoYoverse. Lore summarized from the Genshin Impact Wiki.</footer>
      </section>
    </main>
  );
}
