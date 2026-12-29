"use client";
import { useEffect, useRef } from "react";

// speedY < 0 rises, > 0 falls. spin turns the shape, sway swings it side to side.
type Kind = { shape: string; count: number; size: number; speedY: number; sway: number; wind: number; spin: number };
const k = (shape: string, count: number, size: number, speedY: number, sway = 0.5, wind = 0, spin = 0): Kind =>
  ({ shape, count, size, speedY, sway, wind, spin });

// To change a region, edit its list. Shapes with a picture live in public/particles.
const styles: Record<string, Kind[]> = {
  mondstadt: [k("dot", 40, 2.5, -0.2, 0.4, 1), k("flower", 14, 38, 0.5, 0.8, 0.6, 1), k("feather", 9, 40, 0.4, 1.2, 0.8, 0.6)],
  liyue: [k("diamond", 35, 5, -0.4, 0.2), k("lantern", 10, 58, -0.35, 0.3, 0.1)],
  inazuma: [k("dot", 45, 2, -1.2, 1.5), k("bolt", 8, 36, -0.3, 0.6)],
  sumeru: [k("leaf", 80, 5, 0.5, 1, 0.3, 1)],
  fontaine: [k("ring", 80, 6, -0.8, 0.5)],
  natlan: [k("dot", 80, 2.5, -1.4, 0.8, 0.2)],
  "nod-krai": [k("dot", 40, 3, -0.15, 0.3, 0.2), k("bluebell", 12, 26, 0.35, 0.6, 0.2, 0.8), k("feather", 9, 38, 0.4, 1.2, 0.3, 0.6)],
  snezhnaya: [k("dot", 40, 2.5, 1, 0.6, 0.4), k("snowflake", 30, 11, 0.8, 0.8, 0.4, 1)],
};
const pictures = ["flower", "feather", "lantern", "bluebell"];

export default function Particles({ region, color }: { region: string; color: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const kinds = styles[region] ?? styles.mondstadt;
    const images: Record<string, HTMLImageElement> = {};
    for (const { shape } of kinds)
      if (pictures.includes(shape)) (images[shape] = new Image()).src = `/particles/${shape}.png`;

    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
    resize();
    addEventListener("resize", resize);
    const share = innerWidth < 600 ? 0.45 : 1;
    const dots = kinds.flatMap((s) => Array.from({ length: Math.ceil(s.count * share) }, () => ({
      s, x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      z: 0.5 + Math.random() * 0.5, p: Math.random() * 6.28,
    })));
    const wrap = (v: number, max: number) => ((((v + 40) % (max + 80)) + max + 80) % (max + 80)) - 40;
    let frame = 0;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (region === "inazuma" && t % 4000 < 90) {
        ctx.globalAlpha = 0.12;
        ctx.fillStyle = color;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.fillStyle = ctx.strokeStyle = color;
      for (const d of dots) {
        const { s } = d;
        d.x = wrap(d.x + (s.wind + Math.sin(t / 900 + d.p) * s.sway) * d.z, canvas.width);
        d.y = wrap(d.y + s.speedY * d.z, canvas.height);
        const r = s.size * d.z;
        const img = images[s.shape];
        ctx.globalAlpha = img ? 0.55 + d.z * 0.4 : d.z * 0.7;
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.rotate(Math.sin(t / 1400 + d.p) * s.spin);
        ctx.beginPath();
        if (img) {
          if (img.complete && img.width) ctx.drawImage(img, -r / 2, -r / 2, r, (r * img.height) / img.width);
        } else if (s.shape === "snowflake") {
          ctx.lineWidth = 1.2;
          for (let i = 0; i < 6; i++) {
            ctx.moveTo(0, 0); ctx.lineTo(0, -r);
            ctx.moveTo(0, -r * 0.55); ctx.lineTo(r * 0.3, -r * 0.8);
            ctx.moveTo(0, -r * 0.55); ctx.lineTo(-r * 0.3, -r * 0.8);
            ctx.rotate(Math.PI / 3);
          }
          ctx.stroke();
        } else if (s.shape === "bolt") {
          // Little lightning bolts that flicker.
          ctx.globalAlpha = Math.sin(t / 130 + d.p * 5) > 0.2 ? 0.9 : 0.15;
          [[2, -8], [-6, 2], [-1, 2], [-3, 10], [7, -2], [1, -2], [4, -8]].forEach(([x, y], i) =>
            ctx[i ? "lineTo" : "moveTo"]((x * r) / 18, (y * r) / 18));
          ctx.fill();
        } else {
          if (s.shape === "diamond") {
            ctx.moveTo(0, -r * 1.5); ctx.lineTo(r, 0); ctx.lineTo(0, r * 1.5); ctx.lineTo(-r, 0);
          } else if (s.shape === "leaf") ctx.ellipse(0, 0, r * 1.6, r * 0.6, t / 1000 + d.p, 0, 6.28);
          else ctx.arc(0, 0, r, 0, 6.28);
          if (s.shape === "ring") ctx.stroke(); else ctx.fill();
        }
        ctx.restore();
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); };
  }, [region, color]);

  return <canvas ref={ref} aria-hidden style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 5 }} />;
}
