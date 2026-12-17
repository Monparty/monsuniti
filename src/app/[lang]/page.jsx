import LanguageSwitcher from "../components/LanguageSwitcher";
import Reveal from "../components/Reveal";
import Hero from "../components/Hero";
import About from "../components/About";
import ProfileEducation from "../components/ProfileEducation";
import WorkExperience from "../components/WorkExperience";
import TechStack from "../components/TechStack";
import Projects from "../components/Projects";
import Contact from "../components/Contact";

export default async function Home({ params }) {
    const { lang } = await params;

    return (
        <main className="container mx-auto px-4 lg:px-10 pt-10 pb-20 flex! flex-col gap-8 lg:gap-10">
            <LanguageSwitcher lang={lang} />
            <Hero lang={lang} />
            <Reveal>
                <About lang={lang} />
            </Reveal>
            <Reveal>
                <ProfileEducation lang={lang} />
            </Reveal>
            <Reveal>
                <WorkExperience lang={lang} />
            </Reveal>
            <Reveal>
                <TechStack lang={lang} />
            </Reveal>
            <Reveal>
                <Projects lang={lang} />
            </Reveal>
            <Reveal>
                <Contact lang={lang} />
            </Reveal>
        </main>
    );
}
