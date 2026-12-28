"use client";
import { useRef } from "react";
import content from "@/data/content.json";
import { gsap, useGSAP } from "@/lib/gsap";

const { contact } = content;

const iconClass = "nes-icon is-medium hover:-translate-y-4 transition-all duration-300 ease-in-out";

export default function Contact({ lang }) {
    const container = useRef(null);
    const { contextSafe } = useGSAP({ scope: container });

    // A small speech balloon blinks in above the Gmail icon, then fades away.
    const showCopiedBalloon = contextSafe(() => {
        gsap.timeline()
            .fromTo(".copied-balloon", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.2, ease: "steps(2)" })
            .to(".copied-balloon", { autoAlpha: 0, duration: 0.2, delay: 1.2 });
    });

    const copyEmail = async () => {
        await navigator.clipboard.writeText(contact.email);
        showCopiedBalloon();
    };

    const formatContact = contact.socials.filter((item) => item.icon !== "website");

    return (
        <section ref={container} className="nes-container with-title">
            <h2 className="title">{contact.title[lang]}</h2>
            <div className="flex items-center gap-4 lg:gap-10 mb-6 flex-wrap">
                <div className="relative">
                    <button type="button" aria-label={contact.copyEmail[lang]} onClick={copyEmail}>
                        <i className={`gmail ${iconClass}`}></i>
                    </button>
                    <p
                        role="status"
                        className="copied-balloon nes-balloon from-left invisible absolute! bottom-full left-0 mb-4! text-xs whitespace-nowrap"
                    >
                        {contact.copied[lang]}
                    </p>
                </div>
                {formatContact.map((social) => {
                    return (
                        <a
                            key={social.icon}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.label}
                        >
                            <i className={`${social.icon} ${iconClass}`}></i>
                        </a>
                    );
                })}
            </div>
            <p className="indent-10 leading-7">{contact.message[lang]}</p>
        </section>
    );
}
