"use client";
import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Slides its children up into view the first time they are scrolled to. */
export default function Reveal({ children }) {
    const ref = useRef(null);

    useGSAP(() => {
        if (prefersReducedMotion()) return;

        gsap.from(ref.current, {
            autoAlpha: 0,
            y: 40,
            duration: 0.6,
            ease: "power2.out",
            // Remove the leftover transform when done; a transformed parent
            // would change how `position: fixed` children are placed.
            clearProps: "all",
            scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        });
    });

    return <div ref={ref}>{children}</div>;
}
