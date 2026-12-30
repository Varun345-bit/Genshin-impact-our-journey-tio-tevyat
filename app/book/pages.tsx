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

export function spreads(film: ReactNode): Spread[] {
  return [
    { chapter: "Story", paimon: "Our journal! This is where it all started.",
      left: film,
      right: (  <div style={{
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    gap: "1.4vh",
    padding: "5% 8%",
    boxSizing: "border-box",
    overflow: "hidden"
  }}>
    <h2 style={{ margin: 0 }}>
      How it all began
    </h2>
     <p style={{
      margin: 0,
      fontSize: "1.15vw",
      lineHeight: 1.6,
      fontFamily: '"Segoe Print", "Bradley Hand", "Comic Sans MS", cursive',
    }}>
      Two travelers crossed the sea of stars, side by side, until a world called Teyvat caught them.<br/>
      When they tried to leave, an unknown god barred the way. One twin was taken. The other slept.<br/>
      This journal is the road back.
    </p>
  </div>) },
    { chapter: "Story", paimon: "That's you and your twin, Traveler.",
      left: <Photo src="/art/twins.webp" alt="The twins, back to back" />,
     right: (
   <div className="ink">
    <h2>Two stars</h2>
    <p className="ink">
  One sun, one star. Two travelers born beneath a distant sky,
  wandering from world to world, crossing endless skies and
  countless stars. Wherever one went, the other followed.
  They had seen countless wonders, faced countless journeys,
  and never needed anyone else.<br/>
  They were never bound to a single world, nor did they belong
  to any one place. Their home was the journey itself, and as
  long as they travelled together, no destination truly mattered.
  Until they came upon a world called Teyvat.
  <br/>
  A world unfamiliar to them, yet one they would never forget.
  Before they could continue their journey, an unknown god
  appeared before them, standing between the twins and their
  freedom. Their powers were sealed, their journey interrupted,
  and the stars that once travelled together were torn apart.
  One was taken. The other was left behind, falling into a
  slumber beneath an unfamiliar sky.
  <br/>
  Five hundred years passed. A world that was once unfamiliar
  had changed beyond recognition. Kingdoms had risen and fallen,
  memories had faded, and the truth behind their separation
  remained buried beneath the passage of time. When the traveler
  finally awakened, there was only one thing left to do.
  Find the other half.
  <br/>
  With Paimon by their side, they began a journey across the
  seven nations of Teyvat, meeting new faces, discovering
  forgotten histories, and uncovering secrets hidden even
  from the gods themselves.
  <br/>
  But the sibling they searched for had already awakened long
  before. They had seen this world change, witnessed its
  suffering, and found their own place among the shadows
  of the Abyss. Now, two travelers walk beneath the same sky,
  following different paths through the same world.
  <br/>
  One searches for answers. The other waits at the end of
  a journey yet to be understood. And perhaps, somewhere beyond
  the stars, their paths will cross once more.
</p></div>
)
},
    { chapter: "Heaven", paimon: "The Heavenly Principles... Paimon gets shivers!",
      left: <Photo src="/art/principles.webp" alt="The Heavenly Principles" />,
      right: (<><h2>The Heavenly Principles</h2>
        <ul>{deeds.map(([title, text]) => <li key={title}><b>{title}.</b> {text}</li>)}</ul></>) },
    ...shades.map((x) => ({ chapter: "Heaven", paimon: `${x.name}, the Shade of ${x.domain}!`,
      left: <div className={`shade-photo ${x.id}`}><Photo src={`/art/${x.id}.webp`} alt={x.name} /></div>,
      right: (<><small>Shade of {x.domain}</small><h2>{x.name}</h2><p><em>{x.epithet}</em></p><p>{x.text}</p>
        <ul>{x.more.slice(0, 3).map((m) => <li key={m}>{m}</li>)}</ul></>) })),
    ...history.map((h, i) => ({ chapter: "History", paimon: `${h.title}... turn gently, Traveler.`,
      left: (<><div className={h.more ? `stack-photos n${h.more.length + 1}` : "one-photo"}>{[h.art, ...(h.more ?? [])].map((a) => <Photo key={a} src={`/art/${a}.webp`} alt={h.title} />)}</div></>),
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
        <Link key={g.slug} href={`/${g.slug}`} style={{ "--accent": g.color, backgroundImage: `linear-gradient(#08283166,#082831cc), url(/art/mural-${g.slug}.webp)` } as CSSProperties}>
          <img src={`/nations/${g.slug}.png`} alt="" /><span>{g.name}</span>
        </Link>))}</div>) },
  ];
}
