"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Pic from "../Pic";
import viewpoints from "../data/viewpoints.json";

const key = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

// Asks the Genshin wiki for the address of each "Viewpoint <name>.png" picture, 50 at a time.
async function findPictures(names: string[]) {
  const found: Record<string, string> = {};
  for (let i = 0; i < names.length; i += 50) {
    const query = new URLSearchParams({
      action: "query", format: "json", origin: "*", redirects: "1", prop: "imageinfo", iiprop: "url", iiurlwidth: "800",
      titles: names.slice(i, i + 50).map((n) => `File:Viewpoint ${n}.png`).join("|"),
    });
    const data = await (await fetch(`https://genshin-impact.fandom.com/api.php?${query}`)).json();
    for (const page of Object.values<{ title: string; imageinfo?: { thumburl: string }[] }>(data.query?.pages ?? {})) {
      const url = page.imageinfo?.[0]?.thumburl;
      if (url) found[key(page.title.replace(/^File:Viewpoint |\.png$/g, ""))] = url;
    }
  }
  return found;
}

const lines = [
  (area: string) => `${area}! Do you remember the first time we got here?`,
  (area: string) => `Paimon counted every chest around ${area}. Well, most of them.`,
  () => "We stopped right here just to look. Paimon didn't even ask for food!",
  (area: string) => `${area}... we ran out of stamina more than once around here.`,
  () => "Some places stay with you. This is one of them, Traveler.",
];

export default function Places({ region }: { region: string }) {
  const list = useMemo(() => viewpoints.filter((p) => p.region === region), [region]);
  const [pictures, setPictures] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(0);
  const table = useRef<HTMLUListElement>(null);
  const album = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    findPictures(list.map((p) => p.name)).then(setPictures).catch(() => {});
    // Each photo drops onto the table when you reach it.
    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        (e.target as HTMLElement).style.transitionDelay = `${i * 0.12}s`;
        e.target.classList.add("landed");
        seen.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    table.current?.querySelectorAll(".photo").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [list]);

  if (!list.length) return null;
  const memory = (i: number) => list[i].memory || lines[i % lines.length](list[i].area);
  const here = list[Math.min(open, list.length - 1)];
  const step = (by: number) => setOpen((open + by + list.length) % list.length);
  const picture = (name: string) => [pictures[key(name)]].filter(Boolean);

  return (
    <section className="places">
      <h2>Our memories of {region}</h2>
      <p>{list.length} places. Pick up a photo.</p>
      <ul className="table" ref={table}>
        {list.map((p, i) => (
          <li key={p.id} className="photo" data-paimon={i % 6 === 0 ? memory(i) : undefined}
            style={{ "--r": `${((i * 47) % 15) - 7}deg`, "--x": `${((i * 29) % 17) - 8}px`, "--y": `${(i * 53) % 36}px` } as React.CSSProperties}>
            <button onClick={() => { setOpen(i); album.current?.showModal(); }}>
              <Pic key={pictures[key(p.name)] ?? "waiting"} srcs={picture(p.name)} alt="" label={p.name} />
              <span className="hand">{p.name}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={album} className="album" onClick={(e) => e.target === album.current && album.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        <Pic key={here.id + (pictures[key(here.name)] ?? "")} srcs={picture(here.name)} alt={here.name} label={here.name} />
        <h3 className="hand">{here.name}</h3>
        <small>{here.area}</small>
        <p>{here.description}</p>
        <p className="hand">“{memory(list.indexOf(here))}” — Paimon</p>
        <nav>
          <button onClick={() => step(-1)}>← Previous</button>
          <button onClick={() => album.current?.close()}>Put it back</button>
          <button onClick={() => step(1)}>Next →</button>
        </nav>
      </dialog>
    </section>
  );
}
