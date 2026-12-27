"use client";
import { useEffect, useRef } from "react";

// speedY < 0 rises, > 0 falls. sway is side-to-side movement, wind is steady drift.
const styles: Record<string, { speedY: number; sway: number; wind: number; size: number; shape?: "diamond" | "ring" | "leaf"; flash?: boolean }> = {
  mondstadt: { speedY: -0.2, sway: 0.4, wind: 1, size: 2.5 },
  liyue: { speedY: -0.4, sway: 0.2, wind: 0, size: 5, shape: "diamond" },
  inazuma: { speedY: -1.2, sway: 1.5, wind: 0, size: 2, flash: true },
  sumeru: { speedY: 0.5, sway: 1, wind: 0.3, size: 5, shape: "leaf" },
  fontaine: { speedY: -0.8, sway: 0.5, wind: 0, size: 6, shape: "ring" },
  natlan: { speedY: -1.4, sway: 0.8, wind: 0.2, size: 2.5 },
  "nod-krai": { speedY: -0.15, sway: 0.3, wind: 0.2, size: 3 },
  snezhnaya: { speedY: 1, sway: 0.6, wind: 0.4, size: 3 },
};

export default function Particles({ region, color }: { region: string; color: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = styles[region] ?? styles.mondstadt;
    let frame = 0;
    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    resize();
    addEventListener("resize", resize);
    const dots = Array.from({ length: innerWidth < 600 ? 35 : 80 }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      z: 0.4 + Math.random() * 0.6, p: Math.random() * 6.28,
    }));
    const wrap = (v: number, max: number) => ((v % max) + max) % max;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (s.flash && t % 4000 < 90) {
        ctx.globalAlpha = 0.12;
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.fillStyle = ctx.strokeStyle = color;
      for (const d of dots) {
        d.x = wrap(d.x + (s.wind + Math.sin(t / 900 + d.p) * s.sway) * d.z, canvas.width);
        d.y = wrap(d.y + s.speedY * d.z, canvas.height);
        const r = s.size * d.z;
        ctx.globalAlpha = d.z * 0.7;
        ctx.beginPath();
        if (s.shape === "diamond") {
          ctx.moveTo(d.x, d.y - r * 1.5); ctx.lineTo(d.x + r, d.y);
          ctx.lineTo(d.x, d.y + r * 1.5); ctx.lineTo(d.x - r, d.y);
        } else if (s.shape === "leaf") {
          ctx.ellipse(d.x, d.y, r * 1.6, r * 0.6, t / 1000 + d.p, 0, 6.28);
        } else {
          ctx.arc(d.x, d.y, r, 0, 6.28);
        }
        if (s.shape === "ring") ctx.stroke(); else ctx.fill();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); };
  }, [region, color]);

  return <canvas ref={ref} aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 5 }} />;
}
