import { Sparkle } from "@/components/primitives";
import { SERVICE_CATEGORIES } from "@/lib/clinic";

const ITEMS = SERVICE_CATEGORIES.map(
    (category) => category.name
);

export default function Marquee() {
    return (
        <section
            aria-label="Treatment collection"
            className="marquee relative border-y border-sand bg-cream/70 py-5 text-center"
        >
            <input
                id="treatment-marquee-motion"
                type="checkbox"
                className="marquee-toggle h-5 w-5 cursor-pointer align-middle accent-plum"
                aria-controls="treatment-marquee-track"
            />

            <label
                htmlFor="treatment-marquee-motion"
                className="marquee-toggle-label inline-flex min-h-11 cursor-pointer items-center px-3 text-xs font-semibold text-plum"
            >
                Animate treatment list
            </label>

            <div className="marquee-viewport relative mt-2">
                <div
                    id="treatment-marquee-track"
                    className="marquee-track"
                >
                    {[0, 1].map((copy) => (
                        <div
                            key={copy}
                            aria-hidden={
                                copy === 1 ? true : undefined
                            }
                            className={
                                copy === 1
                                    ? "marquee-copy marquee-copy-repeat"
                                    : "marquee-copy"
                            }
                        >
                            {ITEMS.map((item) => (
                                <span
                                    key={item}
                                    className="inline-flex items-center gap-3"
                                >
                                    <span className="whitespace-nowrap font-display text-xl italic text-plum/80 sm:text-2xl">
                                        {item}
                                    </span>

                                    <Sparkle className="h-3 w-3 shrink-0 text-gild" />
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
