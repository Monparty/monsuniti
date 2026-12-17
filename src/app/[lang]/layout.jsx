import { Chakra_Petch, Press_Start_2P } from "next/font/google";
import "nes.css/css/nes.min.css";
import "lenis/dist/lenis.css";
import "../globals.css"; // last, so our own styles win over the libraries above
import content from "@/data/content.json";
import SmoothScroll from "../components/SmoothScroll";

const { languages, meta } = content;

const pressStart2P = Press_Start_2P({
    weight: "400",
    variable: "--font-press-start",
    subsets: ["latin"],
});

// Press Start 2P has no Thai letters, so Thai text falls back to this font.
const chakraPetch = Chakra_Petch({
    weight: "500",
    variable: "--font-thai",
    subsets: ["thai"],
});

// Build one static page per language: /en and /th. Any other language is a 404.
export function generateStaticParams() {
    return languages.map((lang) => ({ lang }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }) {
    const { lang } = await params;
    return {
        title: meta.title[lang],
        description: meta.description[lang],
    };
}

export default async function RootLayout({ children, params }) {
    const { lang } = await params;

    return (
        <html lang={lang} className={`${pressStart2P.variable} ${chakraPetch.variable}`}>
            <body className="antialiased">
                <SmoothScroll>{children}</SmoothScroll>
            </body>
        </html>
    );
}
