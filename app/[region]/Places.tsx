"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Pic from "../Pic";
import viewpoints from "../data/viewpoints.json";

// Ignores accents, punctuation, capitals and a leading "The" when comparing names.
const key = (name: string) =>
  name.normalize("NFD").toLowerCase().replace(/^the /, "").replace(/[^a-z0-9]/g, "");

// Your own pictures win over the wiki. Save a file in public/viewpoints and add a line, for example:
// "Guhua Sword-Washing Pool": "/viewpoints/guhua.jpg",
const mine: Record<string, string> = {
};

type Page = { title: string; imageinfo?: { thumburl: string }[] };
type Reply = { query?: { pages?: Record<string, Page>; redirects?: { from: string; to: string }[] }; continue?: Record<string, string> };

async function wiki(extra: Record<string, string>): Promise<Reply> {
  const query = new URLSearchParams({ action: "query", format: "json", origin: "*", prop: "imageinfo", iiprop: "url", iiurlwidth: "800", ...extra });
  return (await fetch(`https://genshin-impact.fandom.com/api.php?${query}`)).json();
}

const fileKey = (title: string) => key(title.replace(/^File:Viewpoint |\.(png|jpe?g)$/gi, ""));

// Finds the "Viewpoint <name>" pictures: exact file names first, then a wiki search for the rest.
async function findPictures(region: string, names: string[], show: (found: Record<string, string>) => void) {
  const found: Record<string, string> = {};
  // Some files are .jpg, or keep the quote marks in their name.
  const titles = names.flatMap((n) => [n, `"${n}"`].flatMap((v) => [`File:Viewpoint ${v}.png`, `File:Viewpoint ${v}.jpg`]));
  for (let i = 0; i < titles.length; i += 50) {
    const data = await wiki({ redirects: "1", titles: titles.slice(i, i + 50).join("|") });
    const renamed = new Map((data.query?.redirects ?? []).map((r) => [r.to, r.from]));
    for (const page of Object.values(data.query?.pages ?? {})) {
      const url = page.imageinfo?.[0]?.thumburl;
      if (url) found[fileKey(renamed.get(page.title) ?? page.title)] = url;
    }
    show({ ...found });
  }
  // Next, look through every picture on the wiki's page for this region.
  let more: Record<string, string> = {};
  do {
    const data = await wiki({ titles: `Viewpoint/${region}`, generator: "images", gimlimit: "50", ...more });
    const pages = Object.values(data.query?.pages ?? {}).filter((p) => !p.title.includes("Location"));
    for (const name of names.filter((n) => !found[key(n)])) {
      const url = pages.find((p) => fileKey(p.title) === key(name))?.imageinfo?.[0]?.thumburl;
      if (url) found[key(name)] = url;
    }
    show({ ...found });
    more = data.continue ?? {};
  } while (Object.keys(more).length);

  for (const name of names.filter((n) => !found[key(n)])) {
    const data = await wiki({ generator: "search", gsrnamespace: "6", gsrlimit: "8", gsrsearch: `Viewpoint ${name}` });
    // Skip the "Viewpoint Location" files, which are maps.
    const match = Object.values(data.query?.pages ?? {}).find(
      (p) => !p.title.includes("Location") && fileKey(p.title).includes(key(name)),
    );
    const url = match?.imageinfo?.[0]?.thumburl;
    if (url) { found[key(name)] = url; show({ ...found }); }
  }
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
    findPictures(region, list.map((p) => p.name), setPictures).catch(() => {});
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
  }, [region, list]);

  if (!list.length) return null;
  const memory = (i: number) => list[i].memory || lines[i % lines.length](list[i].area);
  const here = list[Math.min(open, list.length - 1)];
  const step = (by: number) => setOpen((open + by + list.length) % list.length);
  const picture = (name: string) => [mine[name], pictures[key(name)]].filter(Boolean);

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
