/** A list of text items with nes.css pixel-circle bullets. */
export default function BulletList({ items, className = "" }) {
    return (
        <div className="lists pl-3 lg:pl-10">
            <ul className={`nes-list is-circle grid gap-4 leading-7 ${className}`}>
                {items.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        </div>
    );
}
