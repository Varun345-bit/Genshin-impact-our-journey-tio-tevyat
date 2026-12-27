"use client";

import { useState, useEffect } from 'react';

export default function Home() {
  const [showDendro, setShowDendro] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowDendro(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);
    return (
      <>
      <section>
        <div className="section-bg">
          <img src="/regions/my-genshin-wallpapers-so-far-looking-forward-to-fontaine-v0-1fdow92y8cab1.webp" alt="" />
          </div>
          <div className="section-content">
          <h1 style={{ color: 'darkgreen', fontSize: '4rem'  }}> Sumeru</h1>
            </div>
            </section>
            <section>
          <div className="section-details">
            <img src = "/archons/HoYoWiki-image (4).gif" alt="" />
            <div className="text-container">
            <div className="elements" style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <img src="/elements/pyro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/hydro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} /> 
              <img src="/elements/anemo-element-genshin-impact-wiki-guide.png"  alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
              <img src="/elements/electro-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/dendro-element-genshin-impact-wiki-guide.png" alt="" style={{ 
                  width: '60px', 
                  height: '60px', 
                  transition: 'filter 1.5s ease-in-out', 
                  filter: showDendro ? 'none' : 'brightness(0) invert(1)' 
                }} />
              <img src="/elements/cryo-element-genshin-impact-wiki-guide.png" alt="" style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }} />
              <img src="/elements/geo-element-genshin-impact-wiki-guide.png" alt=""style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
            </div>
            <h2 style={{ color: 'darkgreen', fontSize: '4rem'  }}>nahida-'Buer'
            </h2>
            <p>
            Nahida is the Dendro Archon, the young and compassionate God of Wisdom who rules over the nation of Sumeru. Though she was once kept isolated from her people, she uses her ability to connect with dreams and minds to guide them from the shadows. She is most famous for her iconic and slightly humorous analogy regarding "taking a dook-dook," which she uses as a gentle, simple way to explain the importance of letting go of negative emotions and anxiety to find relief. As the avatar of Irminsul (the world's tree of knowledge), she remains one of the most brilliant and curious characters in Teyvat, always seeking to understand the "truth" of the world.
            </p></div>
          </div>
          </section></>
        );
  }