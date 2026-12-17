import content from "@/data/content.json";

const { about } = content;

export default function About({ lang }) {
    return (
        <section id="about" className="nes-container with-title">
            <h2 className="title">{about.title[lang]}</h2>
            <h3 className="text-xl">
                <span className="nes-text is-primary text-xl me-3">#</span>
                {about.heading[lang]}
            </h3>
            <p className="indent-10 leading-7">{about.text[lang]}</p>
        </section>
    );
}
