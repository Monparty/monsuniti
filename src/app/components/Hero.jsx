"use client";
import Image from "next/image";
import { useRef } from "react";
import { ImgComparisonSlider } from "@img-comparison-slider/react";
import content from "@/data/content.json";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const { hero } = content;

const photoClass = "w-[20rem] h-[20rem] lg:w-[30rem] lg:h-[30rem] object-cover";

export default function Hero({ lang }) {
    const container = useRef(null);

    // Intro: the frame pops in, the greeting types itself out, then the CV button appears.
    useGSAP(
        () => {
            if (prefersReducedMotion()) return;

            gsap.timeline()
                .from(".hero-frame", { autoAlpha: 0, scale: 0.8, duration: 0.4, ease: "steps(4)" })
                .fromTo(".hero-greeting", { text: "" }, { text: hero.greeting[lang], duration: 0.8, ease: "none" })
                .from(".hero-cv", { autoAlpha: 0, y: 16, duration: 0.3 });
        },
        { scope: container }
    );

    return (
        <section ref={container} className="flex! justify-center items-center flex-col w-full gap-8">
            <div className="hero-frame nes-container with-title">
                <h1 className="hero-greeting title">{hero.greeting[lang]}</h1>
                <ImgComparisonSlider className="border-0 outline-0">
                    <Image
                        slot="first"
                        src={hero.photo}
                        alt={hero.photoAlt[lang]}
                        width={480}
                        height={480}
                        priority
                        className={photoClass}
                    />
                    <Image
                        slot="second"
                        src={hero.photo8bit}
                        alt={hero.photo8bitAlt[lang]}
                        width={480}
                        height={480}
                        priority
                        className={photoClass}
                    />
                </ImgComparisonSlider>
            </div>
            <a href={hero.cvFile} download className="hero-cv nes-btn w-auto">
                {hero.cvButton[lang]}
            </a>
        </section>
    );
}
