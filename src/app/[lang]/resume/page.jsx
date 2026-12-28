import content from "@/data/content.json";
import styles from "./resume.module.css";

const { about, profile, education, workExperience, techStack, projects, contact } = content;

// Only the professional links belong on a resume.
const resumeLinks = contact.socials.filter(({ icon }) => icon === "github" || icon === "linkedin" || icon === "website");

/** Plain, printable resume (A4) built from the same content.json as the portfolio. */
export default async function Resume({ params }) {
    const { lang } = await params;
    const name = profile.items[0].value[lang];

    return (
        <div className={styles.background}>
            <main className={styles.page}>
                <header>
                    <h1>{name}</h1>
                    <p className={styles.role}>{about.heading[lang]}</p>
                    <p className={styles.contact}>
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                        {resumeLinks.map((link) => (
                            <a key={link.icon} href={link.href} target="_blank" rel="noopener noreferrer">
                                {link.href.replace("https://", "")}
                            </a>
                        ))}
                    </p>
                </header>

                <section>
                    <h2>{about.title[lang]}</h2>
                    <p>{about.text[lang]}</p>
                </section>

                <section>
                    <h2>{techStack.title[lang]}</h2>
                    {techStack.groups.map((group) => (
                        <p key={group.title.en}>
                            <strong>{group.title[lang]}:</strong> {group.skills.map((skill) => skill.name).join(", ")}
                        </p>
                    ))}
                </section>

                <section>
                    <h2>{workExperience.title[lang]}</h2>
                    {workExperience.jobs.map((job) => (
                        <article key={job.company}>
                            <div className={styles.heading}>
                                <h3>{job.company}</h3>
                                <p className={styles.muted}>{job.period[lang]}</p>
                            </div>
                            <p className={styles.muted}>{job.position[lang]} | {job.tech}</p>
                            <ul>
                                {job.details.map((detail) => (
                                    <li key={detail.en}>{detail[lang]}</li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </section>

                <section>
                    <h2>{projects.title[lang]}</h2>
                    {projects.items.map((project) => (
                        <article key={project.title}>
                            <h3>
                                <a href={project.url} target="_blank" rel="noopener noreferrer">
                                    {project.title}
                                </a>
                            </h3>
                            <p className={styles.muted}>{project.tech}</p>
                            <p>{project.summary[lang]}</p>
                            {project.features && (
                                <ul>
                                    {project.features.map((feature) => (
                                        <li key={feature.en}>{feature[lang]}</li>
                                    ))}
                                </ul>
                            )}
                        </article>
                    ))}
                </section>

                <section>
                    <h2>{education.title[lang]}</h2>
                    {education.items.map((item) => (
                        <p key={item.label.en}>
                            <strong>{item.label[lang]}:</strong> {item.value[lang]}
                        </p>
                    ))}
                </section>
            </main>
        </div>
    );
}
