import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";
import { useGSAP } from "@gsap/react";

// Register every plugin once, here. Components import gsap from this file
// instead of from "gsap" so the plugins are always ready.
gsap.registerPlugin(ScrollTrigger, TextPlugin, useGSAP);

/** True when the visitor has asked their device to reduce motion. */
export function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, useGSAP };
