import content from "@/data/content.json";
import BulletList from "./BulletList";

const { workExperience } = content;

export default function WorkExperience({ lang }) {
    return (
        <section className="nes-container with-title border-y-0! border-x-0! pb-0! px-0! lg:border-y-[4px]! lg:border-x-[4px]! lg:px-[2rem]! lg:pb-[2rem]!">
            <h2 className="title">{workExperience.title[lang]}</h2>
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
                {workExperience.jobs.map((job) => (
                    <article key={job.company} className="nes-container with-title">
                        <h3 className="title">{job.company}</h3>
                        <div className="mb-4 pl-2">
                            <p className="mb-2!">{job.position[lang]}</p>
                            <p className="text-xs mb-2!">Tech: {job.tech}</p>
                            <p className="nes-text is-primary text-xs mb-2!">{job.period[lang]}</p>
                        </div>
                        <BulletList items={job.details.map((detail) => detail[lang])} />
                    </article>
                ))}
            </div>
        </section>
    );
}
