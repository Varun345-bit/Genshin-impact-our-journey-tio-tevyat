'use client';
import { TransitionRouter } from "next-transition-router";
import { useRef, useEffect } from 'react';
import { gsap } from "gsap";
import { regions } from "../data/regions";

const BLOCK_SIZE = 60;

export default function TransitionProvider({ children }) {
    // 1. Unified naming: transitionGridRef and blocksRef
    const transitionGridRef = useRef(null);
    const blocksRef = useRef([]); 

    const createTransitionGrid = () => {
        const container = transitionGridRef.current;
        if (!container) return;

        container.innerHTML = "";
        blocksRef.current = [];

        const gridWidth = window.innerWidth;
        const gridHeight = window.innerHeight;

        // 2. Fixed typos: Math.ceil, gridWidth, columns, rows
        const columns = Math.ceil(gridWidth / BLOCK_SIZE);
        const rows = Math.ceil(gridHeight / BLOCK_SIZE) + 1;

        const offsetX = (gridWidth - BLOCK_SIZE * columns) / 2;
        const offsetY = (gridHeight - BLOCK_SIZE * rows) / 2;

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < columns; c++) {
                const block = document.createElement("div");
                block.className = "transition-block";
                // 3. Fixed: style.cssText and background color for visibility
                block.style.cssText = `
                    position: absolute;
                    width: ${BLOCK_SIZE}px;
                    height: ${BLOCK_SIZE}px; 
                    left: ${c * BLOCK_SIZE + offsetX}px; 
                    top: ${r * BLOCK_SIZE + offsetY}px;
                    background-color: black;
                `;
                container.appendChild(block);
                blocksRef.current.push(block);
            }
        }
        gsap.set(blocksRef.current, { opacity: 0 });
    };

    useEffect(() => {
        createTransitionGrid();
        // 4. Fixed: window (lowercase) and addEventListener spelling
        window.addEventListener("resize", createTransitionGrid);
        return () => window.removeEventListener("resize", createTransitionGrid);
    }, []);

    return (
        <TransitionRouter
            auto
            leave={(next, from, to) => {
                const color = regions.find((g) => to === `/${g.slug}`)?.color ?? "#000";
                gsap.set(blocksRef.current, { backgroundColor: color });
                // 5. Safety check with correct ref name
                if (!blocksRef.current || blocksRef.current.length === 0) return next();
    
                const tween = gsap.to(blocksRef.current, {
                    opacity: 1,
                    duration: 0.5,
                    ease: "power2.inOut",
                    stagger: { amount: 0.5, from: "random" },
                    onComplete: next,
                });
                return () => tween.kill();
            }}
            enter={(next) => {
                if (!blocksRef.current || blocksRef.current.length === 0) return next();
    
                gsap.to(blocksRef.current, {
                    opacity: 0,
                    duration: 0.5,
                    ease: "power2.inOut",
                    stagger: { amount: 0.5, from: "random" },
                    onComplete: next,
                });
            }}
        >
            <div 
                ref={transitionGridRef} 
                className="transition-grid" 
                style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }} 
            />
            {children}
        </TransitionRouter>
    );
}
