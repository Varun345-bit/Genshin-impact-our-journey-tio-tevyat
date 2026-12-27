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
          <img src="/regions/prophecy-of-fontaine-3840x2160px-v0-3ceru7ywsd3d1.webp" alt="" />
          </div>
          <div className="section-content">
          <h1 style={{ color: 'rgb(23, 157, 210)', fontSize: '4rem'  }}>fontaine</h1>
            </div>
            </section>
            <section>
            <div className="section-details">
            <img src = "/archons/HoYoWiki-image (3).gif" alt="" />
            <div className="text-container">
            <div className="elements" style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <img src="/elements/pyro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/hydro-element-genshin-impact-wiki-guide.png" alt="" style={{ 
                  width: '60px', 
                  height: '60px', 
                  transition: 'filter 1.5s ease-in-out', 
                  filter: showHydro ? 'none' : 'brightness(0) invert(1)' 
                }} /> 
              <img src="/elements/anemo-element-genshin-impact-wiki-guide.png"  alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
              <img src="/elements/electro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/dendro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/cryo-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/geo-element-genshin-impact-wiki-guide.png" alt=""style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
            </div>
            <h2 style={{ color: 'rgba(23, 157, 210, 1)', fontSize: '4rem'  }}>furina-'Focalor'
            </h2>
            <p>
            Furina de Fontaine is the human body and spirit of the former Hydro Archon, Focalors, who lived for 500 years masquerading as Fontaine's god to deceive the Heavenly Principles and fulfill a fated prophecy. Cursed with immortality and possessing no true divine powers during this masquerade, she endured centuries of isolation and psychological strain until her true nature was exposed during a public trial, which served as the final stage of Focalors' plan to destroy the divine throne and return elemental authority to the Hydro Dragon, Neuvillette. Following the resolution of this crisis, which successfully saved Fontaine's people, Furina's curse of immortality was broken; she legally abdicated her duties and now lives as a mortal human in Fontaine, eventually earning a unique Hydro Vision while returning to her true passion as a stage actress and artistic consultant 
            <br/><br/>"The world is but a stage... and it is the curtain call that decides who has truly triumphed."
            </p>
            </div>
          </div>
          </section></>
        );
  }