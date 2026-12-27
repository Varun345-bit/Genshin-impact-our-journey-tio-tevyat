"use client";

import { useState, useEffect } from 'react';

export default function Home() {
  const [showAnemo, setShowAnemo] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowAnemo(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <section>
        <div className="section-bg">
          <img src="/regions/my-genshin-wallpapers-so-far-looking-forward-to-fontaine-v0-327axiwu8cab1.webp" alt="" />
        </div>
        <div className="section-content">
          <h1 style={{ color: 'teal', fontSize: '4rem' }}>Mondstadt</h1>
        </div>
      </section>

      <section>
        <div className="section-details" >
          <img src="/archons/HoYoWiki-image.gif" alt="Venti"  />
          
          <div className="text-container">
            <div className="elements" style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <img src="/elements/pyro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/hydro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              
              <img 
                src="/elements/anemo-element-genshin-impact-wiki-guide.png" 
                alt="" 
                style={{ 
                  width: '60px', 
                  height: '60px', 
                  transition: 'filter 1.5s ease-in-out', 
                  filter: showAnemo ? 'none' : 'brightness(0) invert(1)' 
                }} 
              />

              <img src="/elements/electro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/dendro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/cryo-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/geo-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
            </div>

            <h2 style={{ color: 'teal', fontSize: '4rem' }}>
              venti-'barbatos'
            </h2>
            
            <p>
              Venti is a free-spirited, wine-loving bard who wanders the streets of Mondstadt. 
              He is secretly Barbatos, the Anemo Archon and God of Freedom. Venti was once a 
              formless wind spirit that rose to godhood 2,600 years ago during a rebellion. 
              He uses the human likeness of a deceased friend to honor the youth who never lived 
              to see the freedom they fought for.
              <br/><br/>
              <strong>"Still, the winds change direction. Someday, they will blow towards a brighter future... Take my blessings and live leisurely from this day onward."</strong>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
