"use client";
import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLenis } from "lenis/react";
import content from "@/data/content.json";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { useHorizontalScroll } from "../hooks/useHorizontalScroll";
import ArrowButton from "./ArrowButton";
import BulletList from "./BulletList";

const { ui } = content;

export default function ProjectPopup({ project, lang, onClose }) {
    const { ref: imageRowRef, scrollLeft, scrollRight } = useHorizontalScroll(160);
    const [zoomedImage, setZoomedImage] = useState(null);
    const container = useRef(null);
    const titleId = useId();
    const lenis = useLenis();

    // Freeze the page behind the popup while it is open.
    useEffect(() => {
        lenis?.stop();
        return () => lenis?.start();
    }, [lenis]);

    // Pop in when opened.
    const { contextSafe } = useGSAP(
        () => {
            if (prefersReducedMotion()) return;

            gsap.from(".popup-backdrop", { autoAlpha: 0, duration: 0.2 });
            gsap.from(".popup-panel", { autoAlpha: 0, scale: 0.8, duration: 0.3, ease: "steps(4)" });
        },
        { scope: container },
    );

    // Shrink out, then let the parent remove the popup.
    const close = contextSafe(() => {
        if (prefersReducedMotion()) return onClose();

        gsap.to(".popup-backdrop", { autoAlpha: 0, duration: 0.2 });
        gsap.to(".popup-panel", { autoAlpha: 0, scale: 0.8, duration: 0.2, ease: "steps(4)", onComplete: onClose });
    });

    // Escape closes the enlarged image first, then the popup.
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key !== "Escape") return;
            if (zoomedImage) setZoomedImage(null);
            else close();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [zoomedImage, close]);

    const screenshotAlt = (index) => `${project.title} ${ui.screenshot[lang]} ${index + 1}`;

    // Rendered straight into <body> so no parent's transform or z-index can trap the popup.
    // data-lenis-prevent lets the popup scroll natively while Lenis is stopped.
    return createPortal(
        <div ref={container} data-lenis-prevent>
            <section
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="popup-panel mx-auto px-4! lg:px-[2rem]! lg:w-1/2 fixed inset-x-0 top-8 lg:top-12 z-20 flex! flex-col max-h-[calc(100dvh-4rem)] lg:max-h-[calc(100dvh-6rem)]"
            >
                {/* The popup never grows taller than the screen: these boxes are flex columns
                    that can shrink (min-h-0), so the description box is what gets shorter. */}
                <div className="nes-container with-title bg-white relative px-4! lg:px-[2rem]! flex flex-col min-h-0">
                    <div className="nes-container with-title flex flex-col min-h-0">
                        <h2 id={titleId} className="title self-start">
                            {project.title}
                        </h2>

                        <div className="flex justify-center gap-3 mb-6">
                            <div className="hidden! lg:flex!">
                                <ArrowButton direction="left" label={ui.scrollLeft[lang]} onClick={scrollLeft} />
                            </div>
                            <div
                                ref={imageRowRef}
                                className="w-full flex overflow-x-scroll gap-3 snap-x snap-mandatory box-project"
                            >
                                {project.images.map((image, index) => (
                                    <div key={image} className="w-[26rem] grid snap-center">
                                        <button
                                            type="button"
                                            className="w-[16rem] cursor-zoom-in p-0! border-0 bg-transparent"
                                            onClick={() => setZoomedImage(image)}
                                            aria-label={`${ui.expand[lang]} ${screenshotAlt(index)}`}
                                        >
                                            <Image
                                                src={image}
                                                alt={screenshotAlt(index)}
                                                width={256}
                                                height={160}
                                                className="w-full h-[10rem] object-cover"
                                            />
                                        </button>
                                    </div>
                                ))}
                            </div>
                            <div className="hidden! lg:flex!">
                                <ArrowButton direction="right" label={ui.scrollRight[lang]} onClick={scrollRight} />
                            </div>
                        </div>

                        <div className="min-h-0 max-h-[50dvh] overflow-y-scroll text-sm">
                            <div className="nes-text is-primary mb-4!">Tech: {project.tech}</div>
                            <p className={`mb-5! pb-5! leading-7 ${project.features ? "border-b-4" : ""}`}>
                                {project.summary[lang]}
                            </p>
                            {project.features && (
                                <BulletList
                                    items={project.features.map((feature) => feature[lang])}
                                    className="mb-0!"
                                />
                            )}
                            {project.note && <p className="mt-5 pt-5 border-t-4 leading-7 mb-0!">{project.note[lang]}</p>}
                        </div>
                        <div className="flex! lg:hidden! justify-end gap-3 pt-4">
                            <ArrowButton direction="left" label={ui.scrollLeft[lang]} onClick={scrollLeft} />
                            <ArrowButton direction="right" label={ui.scrollRight[lang]} onClick={scrollRight} />
                        </div>

                        <div className="absolute -right-8 lg:-right-13 -top-13">
                            <button
                                type="button"
                                className="nes-btn is-error w-fit"
                                onClick={close}
                                aria-label={ui.close[lang]}
                            >
                                x
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <div className="popup-backdrop fixed inset-0 opacity-50 bg-black z-10" onClick={close}></div>

            {zoomedImage && (
                <div
                    className="lightbox-overlay fixed inset-0 z-30 flex items-center justify-center bg-black/85 p-4 cursor-zoom-out"
                    onClick={() => setZoomedImage(null)}
                >
                    <div className="relative">
                        <button
                            type="button"
                            className="nes-btn is-error w-fit absolute top-0 right-0"
                            onClick={() => setZoomedImage(null)}
                            aria-label={ui.closeImage[lang]}
                        >
                            x
                        </button>
                        <Image
                            src={zoomedImage}
                            alt={`${project.title} ${ui.screenshot[lang]}`}
                            width={1920}
                            height={1040}
                            className="lightbox-image max-w-[92vw] max-h-[88vh] w-auto h-auto object-contain"
                            onClick={(event) => event.stopPropagation()}
                        />
                    </div>
                </div>
            )}
        </div>,
        document.body,
    );
}
