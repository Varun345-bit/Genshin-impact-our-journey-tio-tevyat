"use client";
import { useEffect, useRef, useState } from "react";

const VIDEO_ID = "xQwLcLi7xAM";

export default function Cutscene() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.5 });
    seen.observe(ref.current!);
    return () => seen.disconnect();
  }, []);

  return (
    <section ref={ref} className="cutscene" data-paimon="This is how it all started...">
      {visible && (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&mute=1&rel=0`}
          title="Genshin Impact opening cutscene"
          allow="autoplay; encrypted-media; fullscreen"
          allowFullScreen
          style={{ width: "100%", height: "100%", border: 0 }}
        />
      )}
    </section>
  );
}
