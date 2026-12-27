"use client"

import { useState, useEffect } from "react"
export default function Home() {
    const [showHydro, setShowHydro] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowHydro(true);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    return( <><section>
<div className="section-bg">
    <img src=""/>    
</div>
<div className="section-content">
    <h1 style={{color: 'rgb(45, 95, 145)', fontSize: '4rem' }}>Nod krai</h1>
    </div>
    </section>
    <section>
        <div className="section-details">
            <img src="/archons/HoYoWiki-image (&).gif" alt=""/>
            <div className="text-container">
            <div className="elements" style={{display:'flex', gap:'10px', marginBottom:'10px'}}>
                <img src="/elements/pyro-element-genshin-impact-wiki-guide.png" alt="" style={{width:'60px', height:'60px', filter:'brightness(0) invert(1)'}}/>
                <img src="/elements/hydro-element-genshin-impact-wiki-guide.png" alt="" style={{ 
                    width: '60px', 
                    height: '60px', 
                    transition: 'filter 1.5s ease-in-out', 
                    filter: showHydro 
                      ? 'none' 
                      : 'brightness(0.3) invert(1) drop-shadow(0 0 8px rgba(255, 255, 255, 0.6))' 
                  }}/>
                <img src="/elements/anemo-element-genshin-impact-wiki-guide.png" alt="" style={{width:'60px', height:'60px', filter:'brightness(0) invert(1)'}}/>
                <img src="/elements/electro-element-genshin-impact-wiki-guide.png" alt="" style={{width:'60px', height:'60px', filter:'brightness(0) invert(1)'}}/>
                <img src="/elements/dendro-element-genshin-impact-wiki-guide.png" alt=""style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
                <img src="/elements/cryo-element-genshin-impact-wiki-guide.png" alt="" style={{width:'60px', height:'60px', filter:'brightness(0) invert(1)'}}/>
                <img src="/elements/geo-element-genshin-impact-wiki-guide.png" alt=""style={{ width: '60px', height: '60px', filter: 'brightness(0) invert(1)' }}/>
            </div>
            <h2 style={{color:'rgb(45, 95, 145)', fontSize:'4rem'}}>Columbina</h2>

</div>
</div>
    </section>
    
    </>

    )

}