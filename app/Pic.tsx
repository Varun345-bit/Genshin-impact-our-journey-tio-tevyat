/* eslint-disable @next/next/no-img-element */
"use client";
import { useEffect, useRef, useState } from "react";

// Tries each picture address in turn. If none load, shows the first letter instead.
export default function Pic({ srcs, alt, label }: { srcs: string[]; alt: string; label: string }) {
  const list = srcs.filter(Boolean);
  const [at, setAt] = useState(0);
  const ref = useRef<HTMLImageElement>(null);

  // A picture can fail before React is listening, so check once after loading.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setAt((n) => n + 1);
  }, [at]);

  if (at >= list.length) return <span className="nopic" aria-label={alt || label}>{label[0]}</span>;
  return <img ref={ref} src={list[at]} alt={alt} referrerPolicy="no-referrer" onError={() => setAt(at + 1)} />;
}
