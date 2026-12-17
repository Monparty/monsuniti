"use client";
import Image from "next/image";
import { useState } from "react";
import content from "@/data/content.json";
import { useHorizontalScroll } from "../hooks/useHorizontalScroll";
import ArrowButton from "./ArrowButton";
import ProjectPopup from "./ProjectPopup";

const { projects, ui } = content;

export default function Projects({ lang }) {
    const { ref, scrollLeft, scrollRight } = useHorizontalScroll(200);
    const [activeProject, setActiveProject] = useState(null);

    return (
        <>
            <section className="nes-container with-title px-4! lg:px-[2rem]!">
                <h2 className="title">{projects.title[lang]}</h2>
                <div className="flex flex-col-reverse gap-6 lg:flex-col">
                    <div className="flex gap-4 justify-end">
                        <ArrowButton direction="left" label={ui.scrollLeft[lang]} onClick={scrollLeft} />
                        <ArrowButton direction="right" label={ui.scrollRight[lang]} onClick={scrollRight} />
                    </div>
                    <div
                        ref={ref}
                        className="w-full flex overflow-x-scroll gap-6 snap-x snap-mandatory pb-0 lg:pb-6 box-project"
                    >
                        {/* On phones each card is as wide as the row (one card per swipe) and its
                            two buttons wrap onto two lines when they don't fit side by side. */}
                        {projects.items.map((project) => (
                            <article
                                key={project.title}
                                className="nes-container with-title p-2! lg:p-[2rem]! is-centered max-lg:w-full max-lg:shrink-0 lg:w-[26rem] grid! gap-6 snap-center hover:scale-[98%]"
                            >
                                <Image
                                    src={project.images[0]}
                                    alt={project.title}
                                    width={640}
                                    height={346}
                                    className="w-full h-[10rem] object-cover"
                                />
                                <h3 className="text-xl text-start m-0!">{project.title}</h3>
                                <div className="flex max-lg:flex-wrap gap-4">
                                    <a
                                        href={project.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="nes-btn flex-1"
                                    >
                                        {projects.websiteButton[lang]}
                                    </a>
                                    <button
                                        type="button"
                                        className="nes-btn flex-1"
                                        onClick={() => setActiveProject(project)}
                                    >
                                        {projects.detailButton[lang]}
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
            {activeProject && (
                <ProjectPopup project={activeProject} lang={lang} onClose={() => setActiveProject(null)} />
            )}
        </>
    );
}
