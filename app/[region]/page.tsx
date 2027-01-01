/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound } from "next/navigation";
import Places from "./Places";
import Particles from "./Particles";
import Wheel from "./Wheel";
import { regions } from "../data/regions";
import generated from "../data/characters.json";
import extra from "../data/extra-characters.json";
import { flowers } from "../data/flower";
import "./atlas.css";

export const dynamicParams = false;
export const generateStaticParams = () => regions.map((g) => ({ region: g.slug }));

export default async function RegionPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const g = regions.find((x) => x.slug === region);
  if (!g) notFound();
  const regionFlowers = flowers[g.slug as keyof typeof flowers];
  // Characters you add by hand live in extra-characters.json, so "npm run characters" keeps them.
  const characters = [...generated.filter((c) => !extra.some((e) => e.name === c.name)), ...extra];
  const cast = characters.filter((c) => c.region === g.name);
  const nextRegion = regions[regions.indexOf(g) + 1];
  // Nod-Krai uses the Moon Wheel instead of an elemental Vision.
  const vision = `/visions/${g.slug === "nod-krai" ? "moon" : g.element}.png`;

  return (
    <main className="page atlas" style={{ "--accent": g.color } as React.CSSProperties}>
      <Particles region={g.slug} color={g.color} />

      <header className="painting" data-paimon={`This is ${g.name}! Scroll down and Paimon will show you around.`}>
        <img className="art" src={`/art/mural-${g.slug}.webp`} alt={`Mural of ${g.name}`} />
        <div className="plate">
          <img src={`/nations/${g.slug}.png`} alt="" />
          <h1>{g.name}</h1>
          <img src={vision} alt="" />
        </div>
      </header>

      {g.lore && (
  <section className="paper tilt-left">

    {regionFlowers?.first && (
      <img
        className="sprig"
        src={regionFlowers.first}
        alt=""
        style={{ transform: "rotate(-5deg)" }}
      />
    )}

    <small>Field notes</small>
    <p>{g.lore}</p>
  </section>
)}

      {g.archon && (
        <section className="paper archon-file" data-paimon={`Meet ${g.archon.name}!`}>
          {g.archon.image && <img className="portrait" src={g.archon.image} alt={g.archon.name} />}
          <div>
            <small>{g.archon.title}</small>
            <h2>{g.archon.name}</h2>
            <p>{g.archon.bio}</p>
          </div>
        </section>
      )}

      <Places region={g.name} />

      <h2 className="label" data-paimon="Pick a face on the wheel to hear about them!">People we met</h2>
      <Wheel key={g.slug} cast={cast} />

      <section className="paper tilt-right" data-paimon="Remember what we did here?">
        <small>From the Traveler&apos;s journal</small>
        <h2>What happened here</h2>
        <p>{g.journey ?? g.chapter}</p>
      </section>

      <div className="ways">
        <Link className="tag" href="/">Back to the journal</Link>
        {nextRegion && <Link className="tag" href={`/${nextRegion.slug}`}>On to {nextRegion.name} →</Link>}
      </div>
      <footer>Fan-made site, not affiliated with HoYoverse. Artwork © HoYoverse.</footer>
    </main>
  );
}
