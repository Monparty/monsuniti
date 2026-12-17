"use client";
import { useEffect, useRef } from "react";
import { ReactLenis } from "lenis/react";
import { gsap } from "@/lib/gsap";

/**
 * Smooth scrolling for the whole page with Lenis.
 *
 * Lenis is driven by GSAP's ticker (autoRaf: false) so Lenis and GSAP
 * ScrollTrigger update on the same frame and scroll animations stay in sync.
 */
export default function SmoothScroll({ children }) {
    const lenisRef = useRef(null);

    useEffect(() => {
        // GSAP gives time in seconds, Lenis expects milliseconds.
        const update = (time) => lenisRef.current?.lenis?.raf(time * 1000);
        gsap.ticker.add(update);
        return () => gsap.ticker.remove(update);
    }, []);

    return (
        <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1 }}>
            {children}
        </ReactLenis>
    );
}
