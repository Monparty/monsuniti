"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import content from "@/data/content.json";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const { techStack } = content;

export default function TechStack({ lang }) {
    // On mobile the skill names are hidden; tapping a logo shows its name under the group.
    const [selectedSkill, setSelectedSkill] = useState("");
    const container = useRef(null);

    // Each group's buttons pop in one after another when the group scrolls into view.
    useGSAP(
        () => {
            if (prefersReducedMotion()) return;

            gsap.utils.toArray(".skill-group", container.current).forEach((group) => {
                gsap.from(group.querySelectorAll(".nes-btn"), {
                    scale: 0,
                    duration: 0.3,
                    ease: "steps(3)",
                    stagger: 0.05,
                    scrollTrigger: { trigger: group, start: "top 80%", once: true },
                });
            });
        },
        { scope: container }
    );

    return (
        <section ref={container} className="nes-container with-title">
            <h2 className="title">{techStack.title[lang]}</h2>
            <p className="indent-10 pb-4 lg:pb-10 leading-7 mb-0!">{techStack.intro[lang]}</p>
            {techStack.groups.map((group) => {
                const selectedInGroup = group.skills.find((skill) => skill.name === selectedSkill);

                return (
                    <div
                        key={group.title.en}
                        className="skill-group nes-container with-title border-y-0! border-x-0! pb-0! px-0! lg:border-y-[4px]! lg:border-x-[4px]! lg:px-[2rem]! lg:pb-[2rem]! mb-8"
                    >
                        <h3 className="title">{group.title[lang]}</h3>
                        <div className="items-center justify-around gap-2 lg:gap-10 grid grid-cols-2 lg:grid-cols-4">
                            {group.skills.map((skill) => (
                                <button
                                    key={skill.name}
                                    type="button"
                                    className="nes-btn w-auto"
                                    onClick={() => setSelectedSkill(skill.name)}
                                >
                                    <div className="flex justify-center lg:justify-start items-center gap-2 text-sm">
                                        <Image
                                            src={skill.logo}
                                            alt={skill.name}
                                            width={48}
                                            height={48}
                                            className="w-8 h-8 lg:w-12 lg:h-12 object-contain"
                                        />
                                        <div className="hidden lg:block">{skill.name}</div>
                                    </div>
                                </button>
                            ))}
                        </div>
                        <div className="p-6 flex items-center justify-center lg:hidden">{selectedInGroup?.name}</div>
                    </div>
                );
            })}
        </section>
    );
}
