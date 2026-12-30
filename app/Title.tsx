"use client";
import { useEffect, useRef } from "react";

type Point = [number, number];

// Particles morph between the English and Chinese names, and scatter as you scroll.
export default function Title() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shapes: Point[][] = [];
    let dots: { x: number; y: number; dx: number; dy: number }[] = [];
    let frame = 0;

    const logos = ["/art/logo-en.png", "/art/logo-cn.png"].map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    // Turns a logo into a list of points for the particles to fly to.
    const sample = (w: number, h: number, img: HTMLImageElement, maxW: number, maxH: number) => {
      const scale = Math.min(maxW / img.width, maxH / img.height);
      const lw = img.width * scale, lh = img.height * scale;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(img, (w - lw) / 2, h * 0.4 - lh / 2, lw, lh);
      const data = ctx.getImageData(0, 0, w, h).data;
      const step = w < 600 ? 2 : 3;
      const points: Point[] = [];
      for (let y = 0; y < h; y += step)
        for (let x = 0; x < w; x += step)
          if (data[(y * w + x) * 4 + 3] > 128) points.push([x, y]);
      return points.sort(() => Math.random() - 0.5);
    };

    const build = () => {
      if (!canvas.clientWidth || !logos.every((img) => img.complete && img.width)) return;
      const w = (canvas.width = canvas.clientWidth), h = (canvas.height = canvas.clientHeight);
      // Change these numbers to resize the logos.
      shapes = [
        sample(w, h, logos[0], Math.min(w * 0.8, 560), h * 0.4),
        sample(w, h, logos[1], Math.min(w * 0.6, 380), h * 0.38),
      ];
      const count = Math.max(shapes[0].length, shapes[1].length);
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h, dx: (Math.random() - 0.5) * w, dy: (Math.random() - 0.7) * h,
      }));
    };

    const draw = (t: number) => {
      const shape = shapes[still ? 0 : Math.floor(t / 4500) % 2] ?? [];
      const scatter = still ? 0 : Math.min(scrollY / (innerHeight * 0.8), 1);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = 1 - scatter;
      // Blue gradient: change these three colors to restyle the logo.
      const blue = ctx.createLinearGradient(0, canvas.height * 0.26, 0, canvas.height * 0.56);
      blue.addColorStop(0, "#ffffff");
      blue.addColorStop(0.5, "#93d5ff");
      blue.addColorStop(1, "#3b82f6");
      if (scatter < 1 && shape.length)
        dots.forEach((d, i) => {
          const [hx, hy] = shape[i % shape.length];
          d.x += (hx - d.x) * (still ? 1 : 0.07);
          d.y += (hy - d.y) * (still ? 1 : 0.07);
          ctx.fillStyle = i % 9 ? blue : "#ffffff";
          ctx.fillRect(d.x + d.dx * scatter, d.y + d.dy * scatter, 2.4, 2.4);
        });
      frame = requestAnimationFrame(draw);
    };

    logos.forEach((img) => (img.onload = build));
    build();
    // Phones fire "resize" when the address bar moves, so only rebuild on width changes.
    let width = innerWidth;
    const resize = () => { if (innerWidth !== width) { width = innerWidth; build(); } };
    addEventListener("resize", resize);
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); };
  }, []);

  return (
    <header className="title" data-paimon="Hi Traveler! I'm Paimon. Scroll down and follow me!">
      <h1 className="sr">Genshin Impact 原神</h1>
      <canvas ref={ref} aria-hidden />
    </header>
  );
}
