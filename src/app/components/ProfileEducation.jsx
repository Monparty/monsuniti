import content from "@/data/content.json";
import InfoList from "./InfoList";

const { profile, education } = content;

export default function ProfileEducation({ lang }) {
    return (
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
            <InfoList title={profile.title[lang]} items={profile.items} lang={lang} />
            <InfoList title={education.title[lang]} items={education.items} lang={lang} />
        </div>
    );
}
