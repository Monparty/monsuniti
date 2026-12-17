import Image from "next/image";

/** NES button with a pixel arrow, used to scroll a row of images left or right. */
export default function ArrowButton({ direction, label, onClick }) {
    return (
        <button type="button" className="nes-btn w-auto" onClick={onClick} aria-label={label}>
            <Image
                src="/images/arrow.png"
                alt=""
                width={40}
                height={33}
                className={`w-10 object-contain ${direction === "left" ? "rotate-180" : ""}`}
            />
        </button>
    );
}
