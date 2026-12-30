/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Wheel from "./Wheel";
import Cover from "./Cover";
import Places from "./Places";
import Particles from "./Particles";
import { notFound } from "next/navigation";
import { regions } from "../data/regions";
import characters from "../data/characters.json";

export const dynamicParams = false;
export const generateStaticParams = () => regions.map((g) => ({ region: g.slug }));

export default async function RegionPage({ params }: { params: Promise<{ region: string }> }) {
  const { region } = await params;
  const g = regions.find((x) => x.slug === region);
  if (!g) notFound();
  const cast = characters.filter((c) => c.region === g.name);

  const nextRegion = regions[regions.indexOf(g) + 1];

  // Nod-Krai uses the Moon Wheel instead of an elemental Vision.
  const vision = `/visions/${g.slug === "nod-krai" ? "moon" : g.element}.png`;

  return (
    <main className="page" style={{ "--accent": g.color } as React.CSSProperties}>
      <Particles region={g.slug} color={g.color} />
      <Cover key={g.slug} slug={g.slug} name={g.name} vision={vision} />
      <header data-paimon={`This is ${g.name}! Scroll down and Paimon will show you around.`} className="region-hero"
        style={{ backgroundImage: `url("/art/mural-${g.slug}.webp")` }}>
        <img className="emblem" src={`/nations/${g.slug}.png`} alt="" />
        <h1>{g.name}</h1>
        <img className="vision" src={vision} alt={g.slug === "nod-krai" ? "Moon Wheel" : `${g.element} Vision`} />
      </header>
      {g.lore && <p className="prose">{g.lore}</p>}
      {g.archon && (
        <section className="archon" data-paimon={`Meet ${g.archon.name}!`}>
          {g.archon.image && <img src={g.archon.image} alt={g.archon.name} />}
          <div>
            <h2>{g.archon.name}</h2>
            <h3>{g.archon.title}</h3>
            <p className="prose">{g.archon.bio}</p>
          </div>
        </section>
      )}
      <Places region={g.name} />
      <h2 data-paimon="Pick a face on the wheel to hear about them!">Characters</h2>
      <Wheel key={g.slug} cast={cast} />
      <h2 data-paimon="Remember what we did here?">The Traveler here</h2>
      <p className="prose">{g.journey ?? g.chapter}</p>
      <Link className="next" href={nextRegion ? `/${nextRegion.slug}` : "/"}>
        {nextRegion ? `Continue the journey to ${nextRegion.name}` : "Return to the start of the road"}
      </Link>
      <footer>Fan-made site, not affiliated with HoYoverse.</footer>
    </main>
  );
}
