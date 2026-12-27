/* eslint-disable @next/next/no-img-element */
"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Title from "./Title";
import { regions } from "./data/regions";

// One continuous shot: title screen -> cutscene -> dissolves into heaven.
export default function Intro() {
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(ref);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const film = video.current!;
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.6,
          onUpdate: ({ progress }) => {
            if (progress > 0.15 && progress < 0.9) film.play().catch(() => {});
            else film.pause();
          },
        },
      })
        .to(".hero-ui", { opacity: 0, y: -60, duration: 1 })
        .to(".hero-bg", { scale: 1.7, duration: 2 }, 0)
        .fromTo(".film", { clipPath: "circle(0% at 50% 45%)" }, { clipPath: "circle(125% at 50% 45%)", duration: 1.5 }, 0.8)
        .to({}, { duration: 4 }) // the video holds the screen
        .to(".glow", { opacity: 1, duration: 0.8 })
        .to(".intro-stage", { autoAlpha: 0, duration: 1.2 });
    });
    return () => media.revert();
  }, []);

  const watch = () => {
    const el = ref.current!;
    scrollTo({ top: el.offsetTop + (el.offsetHeight - innerHeight) * 0.35, behavior: "smooth" });
  };

  return (
    <div className="intro" ref={ref}>
      <div className="intro-stage">
        <div className="hero-bg" />
        <div className="motes" aria-hidden>
          {Array.from({ length: 28 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${(i * 1.7) % 12}s`, animationDuration: `${9 + (i % 6) * 2}s` }} />
          ))}
        </div>
        <Title />
        <div className="hero-ui">
          <p>Seven elements. Countless stories. One lost twin.</p>
          <div className="actions">
            <button onClick={watch}>Watch the opening</button>
            <button onClick={() => document.querySelector(".nations")?.scrollIntoView({ behavior: "smooth" })}>Explore Teyvat</button>
          </div>
          <ul>
            {regions.map((g) => (
              <li key={g.slug}>
                <Link href={`/${g.slug}`} style={{ "--accent": g.color } as React.CSSProperties}>
                  <img src={`/nations/${g.slug}.png`} alt="" />
                  <span>{g.name}</span>
                </Link>
              </li>
            ))}
          </ul>
          <small>Scroll to begin ▼</small>
        </div>
        <div className="film">
          <video ref={video} src="/video/intro.mp4" poster="/video/poster.jpg" muted={muted} playsInline loop preload="auto" />
          <button onClick={() => setMuted(!muted)}>{muted ? "Sound on" : "Sound off"}</button>
        </div>
        <div className="glow" />
      </div>
    </div>
  );
}
