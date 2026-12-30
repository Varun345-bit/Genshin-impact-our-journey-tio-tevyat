/* eslint-disable @next/next/no-img-element */
"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Any element with data-paimon="..." makes Paimon say that line when it scrolls into view.
export default function Paimon() {
  const path = usePathname();
  const [line, setLine] = useState("");
  const [quiet, setQuiet] = useState(false);
  const [spot, setSpot] = useState(0);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        setLine((e.target as HTMLElement).dataset.paimon!);
        setSpot((n) => n + 1); // fly to the next spot
      }),
      { rootMargin: "-40% 0px -40% 0px" },
    );
    document.querySelectorAll("[data-paimon]").forEach((el) => seen.observe(el));
    return () => seen.disconnect();
  }, [path]);

  // The speech bubble goes away after a few seconds so it doesn't cover the page.
  useEffect(() => {
    const timer = setTimeout(() => setLine(""), 4000);
    return () => clearTimeout(timer);
  }, [line, spot]);

  // Pages of the journal can also give Paimon a line.
  useEffect(() => {
    const say = (e: Event) => { setLine((e as CustomEvent<string>).detail); setSpot((n) => n + 1); };
    addEventListener("paimon", say);
    return () => removeEventListener("paimon", say);
  }, []);

  return (
    <div className={`guide spot-${spot % 4}`}>
      {!quiet && line && <p key={line} aria-live="polite">{line}</p>}
      <button onClick={() => setQuiet(!quiet)} aria-label={quiet ? "Let Paimon talk" : "Quiet Paimon"}>
        <img src="/art/paimon.webp" alt="Paimon" />
      </button>
    </div>
  );
}
