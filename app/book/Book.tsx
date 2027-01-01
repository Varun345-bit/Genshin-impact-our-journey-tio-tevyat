"use client";
import { useEffect, useRef, useState } from "react";
import Title from "../Title";
import Table from "./Table";
import { spreads } from "./pages";
import { curl } from "./curl";
import "./book.css";

// Corner flourish for the cover, drawn once and mirrored into the four corners.
const Corner = () => (
  <svg className="corner" viewBox="0 0 100 100" aria-hidden>
    <path d="M4 96V30C4 14 14 4 30 4h66M14 96V38c0-14 10-24 24-24h58" />
    <path d="M14 46c22 4 36-6 34-20-1-10-14-12-17-4-2 7 6 11 10 6M46 14c-4 22 6 36 20 34 10-1 12-14 4-17-7-2-11 6-6 10" />
    <circle cx="30" cy="30" r="4" />
  </svg>
);

export default function Book() {
  const ref = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [phone, setPhone] = useState(false);
  const [at, setAt] = useState(0); // 0 = closed, 1 = first opening
  const [muted, setMuted] = useState(true);

  const film = (
    <>
      <div className="photo-box">
        <video ref={video} src="/video/intro.mp4" poster="/video/poster.jpg" muted={muted} playsInline loop />
      </div>
      <button className="sound" onClick={() => setMuted(!muted)}>{muted ? "Sound on" : "Sound off"}</button>
    </>
  );
  // Phones show one page at a time, so long openings become two pages there.
  const list = spreads(film).flatMap((s) => (phone && s.split ? [{ ...s, right: null }, { ...s, left: null }] : [s]));
  const count = list.length;

  useEffect(() => {
    const query = matchMedia("(max-width: 800px)");
    const update = () => setPhone(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Scrolling turns the pages, forwards and backwards.
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = ref.current!;
    const target = () => Math.max(0, scrollY - root.offsetTop) / ((root.offsetHeight - innerHeight) / count);
    let shown = target();
    let frame = 0;

    const draw = () => {
      // Ease towards the scroll position, so a page has some weight to it.
      shown += (target() - shown) * (still ? 1 : 0.14);
      if (Math.abs(target() - shown) < 0.002) shown = target();
      let open = 0;
      root.querySelectorAll<HTMLElement>(".sheet").forEach((sheet, i) => {
        // Each opening rests for a while, then the page turns.
        let t = Math.min(1, Math.max(0, (shown - i - 0.35) / 0.65));
        t = still ? Math.round(t) : t * t * (3 - 2 * t);
        sheet.style.zIndex = String(t > 0.5 ? i + 1 : count - i);
        if (i === 0) {
          // The hard cover stays stiff.
          sheet.style.transform = `rotateY(${-180 * t}deg)`;
          root.style.setProperty("--open", String(t));
        } else {
          sheet.style.transform = `rotateY(${t > 0.5 ? -180 : 0}deg)`;
          curl(sheet, t);
        }
        if (t > 0.5) open = i + 1;
      });
      setAt(open);
      frame = shown === target() ? 0 : requestAnimationFrame(draw);
    };
    const wake = () => { frame ||= requestAnimationFrame(draw); };
    draw();
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    return () => {
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
      cancelAnimationFrame(frame);
      root.querySelectorAll<HTMLElement>(".sheet").forEach((sheet) => curl(sheet, 0));
    };
  }, [count, phone]);

  useEffect(() => {
    if (at === 1) video.current?.play().catch(() => {});
    else video.current?.pause();
    if (at > 0) dispatchEvent(new CustomEvent("paimon", { detail: list[at - 1].paimon }));
  }, [at, phone]); // eslint-disable-line react-hooks/exhaustive-deps

  const goTo = (n: number) => {
    const root = ref.current!;
    scrollTo({ top: root.offsetTop + ((root.offsetHeight - innerHeight) / count) * (n + 0.15), behavior: "smooth" });
  };

  // Only the pages near the open one are drawn, to keep scrolling smooth.
  const page = (n: number, className: string, children: React.ReactNode) => (
    <div className={`${className} ${at === n ? "writing" : ""}`} inert={at !== n}>
      {Math.abs(at - n) <= 2 && <div className="ink">{children}</div>}
    </div>
  );

  const cover = (
    <div className="face front cover">
      <span className="spine" />
      <Corner /><Corner /><Corner /><Corner />
      <Title />
    </div>
  );

  // Wide screens show two pages at a time, phones show one.
  const sheets = phone
    ? [{ front: cover, back: <div className="face back page" /> },
       ...list.slice(0, -1).map((s, i) => ({ front: page(i + 1, "face front page", <>{s.left}{s.right}</>), back: <div className="face back page" /> }))]
    : [{ front: cover, back: page(1, "face back page", list[0].left) },
       ...list.slice(0, -1).map((s, i) => ({ front: page(i + 1, "face front page", s.right), back: page(i + 2, "face back page", list[i + 1].left) }))];
  const last = list[count - 1];

  return (
    <div className="journal" ref={ref} style={{ height: `${count * 85 + 100}vh` }}>
      <div className="desk">
        <Table />
        <div className={`book ${phone ? "single" : ""}`} style={{ "--read": at / count } as React.CSSProperties}>
          <div className="board" />
          <div className="binding" />
          <div className="base">{page(count, "face front page", phone ? <>{last.left}{last.right}</> : last.right)}</div>
          {sheets.map((s, i) => (
            <div className={i ? "sheet" : "sheet hard"} key={`${phone}-${i}`}>{s.front}{s.back}{!i && <span className="edge" />}</div>
          ))}
          <div className="ribbon" />
        </div>
        <nav className="tabs" aria-label="Chapters">
          {["Story", "Heaven", "History", "Map"].map((name) => (
            <button key={name} aria-pressed={list[at - 1]?.chapter === name}
              onClick={() => goTo(list.findIndex((s) => s.chapter === name) + 1)}>{name}</button>
          ))}
        </nav>
      </div>
    </div>
  );
}
