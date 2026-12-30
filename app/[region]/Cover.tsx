/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useState } from "react";

// Each region opens like a book: its mural is the cover, which swings open.
export default function Cover({ slug, name, vision }: { slug: string; name: string; vision: string }) {
  const [state, setState] = useState<"closed" | "opening" | "gone">("closed");

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setState("gone"); return; }
    const wait = state === "closed" ? 1800 : 1300;
    if (state === "gone") return;
    const timer = setTimeout(() => setState(state === "closed" ? "opening" : "gone"), wait);
    return () => clearTimeout(timer);
  }, [state]);

  if (state === "gone") return null;
  return (
    <button className={`region-cover ${state}`} onClick={() => setState("opening")} aria-label={`Open the book of ${name}`}>
      <span className="leaf">
        <img src={`/art/mural-${slug}.webp`} alt="" />
        <span className="plate">
          <img src={`/nations/${slug}.png`} alt="" />
          <b>{name}</b>
          <img src={vision} alt="" />
        </span>
      </span>
    </button>
  );
}
