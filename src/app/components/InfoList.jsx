import BulletList from "./BulletList";

/**
 * A titled box listing "label : value" rows.
 * Used by the Profile and Education sections.
 */
export default function InfoList({ title, items, lang }) {
    const rows = items.map((item) => `${item.label[lang]} : ${item.value[lang]}`);

    return (
        <section className="nes-container with-title">
            <h2 className="title">{title}</h2>
            <BulletList items={rows} />
        </section>
    );
}
