"use client";
import { useEffect, useRef, useState } from "react";

// Put your file at public/video/intro.mp4
export default function Cutscene() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    const video = ref.current!;
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }, { threshold: 0.5 });
    seen.observe(video);
    video.load();
    return () => seen.disconnect();
  }, []);

  return (
    <section className="cutscene" data-paimon="This is how it all started...">
      <video ref={ref} muted={muted} playsInline loop preload="metadata">
        <source src="/video/intro.mp4" type="video/mp4" onError={() => setMissing(true)} />
      </video>
      {missing
        ? <p>Add your cutscene as public/video/intro.mp4</p>
        : <button onClick={() => setMuted(!muted)}>{muted ? "Sound on" : "Sound off"}</button>}
    </section>
  );
}
