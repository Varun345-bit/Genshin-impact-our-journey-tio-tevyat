"use client";

import { useState, useEffect } from 'react';

export default function Home() {
  const [showElectro, setShowElectro] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowElectro(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
    return (
      <>
      <section>
        <div className="section-bg">
          <img src="/regions/my-genshin-wallpapers-so-far-looking-forward-to-fontaine-v0-3m4c5rdt8cab1.webp" alt="" />
          </div>
          <div className="section-content">
             <h1 style={{ color: 'purple', fontSize: '4rem'  }}>inazuma</h1>
            </div>
            </section>
            <section>
            <div className="section-details">
            <img src = "/archons/HoYoWiki-image (2).gif"  alt="" />
            <div className="text-container">
            <div className="elements" style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <img src="/elements/pyro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/hydro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} /> 
              <img src="/elements/anemo-element-genshin-impact-wiki-guide.png"  alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
              <img src="/elements/electro-element-genshin-impact-wiki-guide.png" alt="" style={{ 
                  width: '60px', 
                  height: '60px', 
                  transition: 'filter 1.5s ease-in-out', 
                  filter: showElectro ? 'none' : 'brightness(0) invert(1)' 
                }} />
              <img src="/elements/dendro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/cryo-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/geo-element-genshin-impact-wiki-guide.png" alt=""style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
            </div>
            <h2 style={{ color: 'purple', fontSize: '4rem'  }}>Raiden ei-'Beelzebul'
            </h2>
            <p>
            Raiden Ei is the current Electro Archon and the God of Eternity who rules over Inazuma. She is the true identity of the Raiden Shogun, though she often delegates the physical rule of her nation to an autonomous puppet she created, while her own consciousness resides within her sword in the Plane of Euthymia
            <br/>"The world remains constant over the course of a thousand years, but human life is like the morning dew. This is why I must pursue Eternity."
            </p>
            </div>
          </div>
          </section></>
        );
  }