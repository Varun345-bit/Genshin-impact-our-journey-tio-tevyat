/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { ReactNode, CSSProperties } from "react";
import { deeds, shades } from "../data/heaven";
import { history } from "../data/history";
import { regions } from "../data/regions";

// One entry per opening of the book. Add, remove or reorder entries to change the story.
export type Spread = { chapter: string; paimon: string; left: ReactNode; right: ReactNode };

const Photo = ({ src, alt }: { src: string; alt: string }) => (
  <div className="photo-box"><img src={src} alt={alt} loading="lazy" /></div>
);

const Twins = ({ who }: { who: string }) => (
  <div className={`sketches ${who}`} aria-hidden>
    <img src="/art/aether-sleep.webp" alt="" loading="lazy" />
    <img src="/art/lumine-sleep.webp" alt="" loading="lazy" />
  </div>
);

export function spreads(film: ReactNode): Spread[] {
  return [
    { chapter: "Story", paimon: "Our journal! This is where it all started.",
      left: film,
      right: (<><h2>How it all began</h2>
        <p>Two travelers crossed the sea of stars, side by side, until a world called Teyvat caught them.</p>
        <p>When they tried to leave, an unknown god barred the way. One twin was taken. The other slept.</p>
        <p>This journal is the road back.</p></>) },
    { chapter: "Story", paimon: "That's you and your twin, Traveler.",
      left: <Photo src="/art/twins.webp" alt="The twins, back to back" />,
      right: (<><h2>Two stars</h2>
        <p>One sun, one star. They travelled from world to world and never needed anyone else.</p>
        <p>Teyvat was where their paths split.</p></>) },
    { chapter: "Heaven", paimon: "The Heavenly Principles... Paimon gets shivers!",
      left: <Photo src="/art/principles.webp" alt="The Heavenly Principles" />,
      right: (<><h2>The Heavenly Principles</h2>
        <ul>{deeds.map(([title, text]) => <li key={title}><b>{title}.</b> {text}</li>)}</ul></>) },
    ...shades.map((x) => ({ chapter: "Heaven", paimon: `${x.name}, the Shade of ${x.domain}!`,
      left: <Photo src={`/art/${x.id}.webp`} alt={x.name} />,
      right: (<><small>Shade of {x.domain}</small><h2>{x.name}</h2><p><em>{x.epithet}</em></p><p>{x.text}</p>
        <ul>{x.more.slice(0, 3).map((m) => <li key={m}>{m}</li>)}</ul></>) })),
    ...history.map((h, i) => ({ chapter: "History", paimon: `${h.title}... watch the twins!`,
      left: (<><div className={h.more ? `stack-photos n${h.more.length + 1}` : "one-photo"}>{[h.art, ...(h.more ?? [])].map((a) => <Photo key={a} src={`/art/${a}.webp`} alt={h.title} />)}</div><Twins who={h.who} /></>),
      right: (<><small>Chapter {i + 1} · {h.when}</small><h2>{h.title}</h2><p>{h.text}</p>
        <ul>{h.points.map((x) => <li key={x}>{x}</li>)}</ul>
        {h.nations && (<div className="marks">{h.nations.map(([slug, line]) => (
          <Link key={slug} href={`/${slug}`}><img src={`/nations/${slug}.png`} alt={slug} /><span>{line}</span></Link>
        ))}</div>)}</>) })),
    { chapter: "Map", paimon: "Now the journey! Where should we go first?",
      left: (<><h2>The road ahead</h2>
        <p>Every nation holds a clue. Choose a seal and turn to its pages.</p>
        <p className="fine">Fan-made site, not affiliated with HoYoverse. Lore summarized from the Genshin Impact Wiki. Nation artwork © HoYoverse.</p></>),
      right: (<div className="seals">{regions.map((g) => (
        <Link key={g.slug} href={`/${g.slug}`} style={{ "--accent": g.color, backgroundImage: `linear-gradient(#08283166,#082831cc), url(/art/${g.slug}.webp)` } as CSSProperties}>
          <img src={`/nations/${g.slug}.png`} alt="" /><span>{g.name}</span>
        </Link>))}</div>) },
  ];
}
