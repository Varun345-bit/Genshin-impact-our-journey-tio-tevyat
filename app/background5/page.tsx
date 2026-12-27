"use client";

import { useState, useEffect } from 'react';

export default function Home() {
  const [showHydro, setShowHydro] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHydro(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
    return (
      <>
      <section>
        <div className="section-bg">
          <img src="/regions/2024-09-28-19-01-37-story-chapterv-act1-flowersresplendentonthesunscorchedsojourn-p2.mp4_snapshot_01.46.57_2024.09.30_18.51.48.jpg" alt="" />
          </div>
          <div className="section-content">
          <h1 style={{ color:'rgb(200, 59, 21)', fontSize: '4rem'  }}>Natlan</h1>
            </div>
            </section>
            <section>
            <div className="section-details">
            <img src = "/archons/HoYoWiki-image (5).gif" alt="" />
            <div className="text-container">
            <div className="elements" style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <img src="/elements/pyro-element-genshin-impact-wiki-guide.png" alt="" style={{ 
                  width: '60px', 
                  height: '60px', 
                  transition: 'filter 1.5s ease-in-out', 
                  filter: showHydro ? 'none' : 'brightness(0) invert(1)' 
                }} />
              <img src="/elements/hydro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/> 
              <img src="/elements/anemo-element-genshin-impact-wiki-guide.png"  alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
              <img src="/elements/electro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/dendro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/cryo-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/geo-element-genshin-impact-wiki-guide.png" alt=""style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
            </div>
            <h2 style={{ color: 'rgb(198, 59, 21)', fontSize: '4rem'  }}>Mavuika-'Haborym'
            </h2>
            <p>
            Mavuika is the human-born Pyro Archon and God of War (demon name Haborym) who rules Natlan with a selfless, modern leadership style. Originally a mortal warrior from the Scions of the Canopy, she sacrificed her life force 500 years ago to preserve the Sacred Flame and was resurrected in the present era to lead the "Six Heroes" in a final stand against the Abyss. A master of the motorcycle-like Flamestrider, she views her divinity as a duty rather than an identity, and is a firm believer in the power of the Flame.<br/>
            <br/>"Archonhood is status, authority, and a spiritual symbol. But it is not who 'I' am." 
            </p>
            </div>
          </div>
          </section></>
        );
  }