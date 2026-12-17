import Link from "next/link";
import content from "@/data/content.json";

const { languages, ui } = content;

/** Floating button that links to the same page in the other language. */
export default function LanguageSwitcher({ lang }) {
    const otherLang = languages.find((language) => language !== lang);

    return (
        <Link
            href={`/${otherLang}`}
            hrefLang={otherLang}
            scroll={false}
            aria-label={ui.switchLanguage[lang]}
            className="nes-btn is-primary fixed! top-4 right-4 z-[5] text-xs"
        >
            {otherLang.toUpperCase()}
        </Link>
    );
}
