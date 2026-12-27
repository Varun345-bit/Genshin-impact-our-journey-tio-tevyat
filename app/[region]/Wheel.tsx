/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";

type Character = { name: string; element: string; weapon: string; title: string; description: string; image: string; splash: string; rarity: number };

const STEP = 24; // degrees between icons on the wheel

export default function Wheel({ cast }: { cast: Character[] }) {
  // "turn" keeps counting up or down, so the wheel always spins the short way.
  const [turn, setTurn] = useState(0);
  const n = cast.length;
  if (!n) return null;
  const at = ((turn % n) + n) % n;
  const c = cast[at];
  const offset = (i: number) => ((((i - at) % n) + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);

  return (
    <section className="wheel" aria-label="Characters"
      onKeyDown={(e) => { if (e.key === "ArrowDown") { e.preventDefault(); setTurn(turn + 1); } if (e.key === "ArrowUp") { e.preventDefault(); setTurn(turn - 1); } }}>
      <div className="splash" data-name={c.name}>
        <img key={c.name} src={c.splash || c.image} alt={c.name} referrerPolicy="no-referrer"
          onError={(e) => { if (e.currentTarget.src !== c.image) e.currentTarget.src = c.image; }} />
      </div>

      <div className="info" key={c.name} aria-live="polite">
        <div className="stars">{"★".repeat(c.rarity)}</div>
        <h3>{c.name}</h3>
        <p className="role">{c.title}</p>
        <p>{c.description}</p>
        <dl>
          <div><dt>Element</dt><dd>{c.element}</dd></div>
          <div><dt>Weapon</dt><dd>{c.weapon}</dd></div>
        </dl>
      </div>

      <div className="ring">
        <button className="arrow up" onClick={() => setTurn(turn - 1)} aria-label="Previous character">▲</button>
        {cast.map((x, i) => {
          const o = offset(i);
          const shown = Math.abs(o) <= 3;
          return (
            <button key={x.name} className={o === 0 ? "orb on" : "orb"} aria-label={x.name} aria-pressed={o === 0}
              tabIndex={shown ? 0 : -1} onClick={() => setTurn(turn + o)}
              style={{ "--a": `${o * STEP}deg`, "--back": `${-o * STEP}deg`, opacity: shown ? 1 : 0, pointerEvents: shown ? "auto" : "none" } as React.CSSProperties}>
              <img src={x.image} alt="" loading="lazy" referrerPolicy="no-referrer" />
            </button>
          );
        })}
        <button className="arrow down" onClick={() => setTurn(turn + 1)} aria-label="Next character">▼</button>
      </div>
    </section>
  );
}
