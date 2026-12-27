"use client";

import { useState, useEffect } from 'react';

export default function Home() {
  const [showGeo, setShowGeo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowGeo(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
    return (
      <>
      <section>
        <div className="section-bg">
          <img src="/regions/my-genshin-wallpapers-so-far-looking-forward-to-fontaine-v0-hysiasdt8cab1.webp" alt="" />
          </div>
          <div className="section-content">
          <h1 style={{ color: 'ORange', fontSize: '4rem'  }}>Liyue</h1>
            </div>
            </section>
            <section>
          <div className="section-details">
            
            <img src = "/archons/HoYoWiki-image (1).gif" alt="" />
            <div className="text-container">
            <div className="text-container">
            <div className="elements" style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <img src="/elements/pyro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/hydro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} /> 
              <img src="/elements/anemo-element-genshin-impact-wiki-guide.png"  alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
              <img src="/elements/electro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/dendro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/cryo-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/geo-element-genshin-impact-wiki-guide.png" alt="" style={{ 
                  width: '60px', 
                  height: '60px', 
                  transition: 'filter 1.5s ease-in-out', 
                  filter: showGeo ? 'none' : 'brightness(0) invert(1)' 
                }} />
            </div>
            </div>
            <h2 style={{ color: 'ORange', fontSize: '4rem'  }}>zhongli-'Morax'
            </h2>
            <p>
            Zhongli is a calm, highly cultured consultant at the Wangsheng Funeral Parlor in Liyue. In reality, he is the mortal vessel of Morax, the Geo Archon and God of Contracts, who faked his death to experience the world as a commoner. At over 6,000 years old, he is the oldest known individual in Teyvat<br/>"Osmanthus wine tastes the same as I remember... but where are those who share the memory?"
            </p>
            </div>
          </div>
          </section></>
        );
  }