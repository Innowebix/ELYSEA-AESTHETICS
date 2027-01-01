"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

import { CLINIC } from "@/lib/clinic";
import { GOOGLE_REVIEWS } from "@/lib/reviews";
import { cn } from "@/lib/utils";

/** Short reviews are set larger, so every card carries similar weight. */
function getQuoteSize(text: string) {
    if (text.length < 150) return "text-[1.6rem] leading-[1.3] sm:text-[2rem]";
    if (text.length < 260) return "text-[1.3rem] leading-[1.4] sm:text-[1.55rem]";
    return "text-[1.05rem] leading-[1.55] sm:text-[1.15rem]";
}

/**
 * A row of Google reviews that swipes, scrolls or moves with the arrows.
 * It never moves by itself, and every review is in the page without JavaScript.
 */
export default function GoogleReviews() {
    const track = useRef<HTMLUListElement>(null);
    const [edge, setEdge] = useState({ start: true, end: false });

    useEffect(() => {
        const element = track.current;
        if (!element) return;

        const update = () => {
            const start = element.scrollLeft <= 4;
            const end =
                element.scrollLeft + element.clientWidth >= element.scrollWidth - 4;

            setEdge((current) =>
                current.start === start && current.end === end
                    ? current
                    : { start, end }
            );
        };

        update();
        element.addEventListener("scroll", update, { passive: true });
        const observer = new ResizeObserver(update);
        observer.observe(element);

        return () => {
            element.removeEventListener("scroll", update);
            observer.disconnect();
        };
    }, []);

    function move(direction: 1 | -1) {
        const element = track.current;
        const [first, second] = element?.children ?? [];
        if (!element || !first || !second) return;

        const step =
            second.getBoundingClientRect().left - first.getBoundingClientRect().left;
        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        element.scrollBy({
            left: step * direction,
            behavior: reducedMotion ? "auto" : "smooth",
        });
    }

    if (GOOGLE_REVIEWS.length === 0) return null;

    return (
        <section
            id="reviews"
            aria-labelledby="reviews-title"
            className="ribbed bg-blush py-16 text-plum sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-[1440px]">
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 px-5 sm:px-10 lg:px-16">
                    <div>
                        <h2
                            id="reviews-title"
                            className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                        >
                            What patients say on Google
                        </h2>
                        <p className="mt-4 flex flex-wrap items-center gap-x-5 text-base text-plum/85">
                            {CLINIC.reviewVerifiedOn && (
                                <span>
                                    Rated {CLINIC.rating.toFixed(1)} out of 5 from{" "}
                                    {CLINIC.googleReviewCount} reviews
                                </span>
                            )}
                            <a
                                href={CLINIC.reviewsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center text-[15px] font-semibold underline decoration-plum/35 underline-offset-[6px] transition-colors hover:text-wine hover:decoration-wine"
                            >
                                Read them on Google
                            </a>
                        </p>
                    </div>

                    {/* Nothing to move through when every review already fits. */}
                    <div className={cn("flex gap-3", edge.start && edge.end && "hidden")}>
                        {([-1, 1] as const).map((direction) => {
                            const Icon = direction === 1 ? ArrowRight : ArrowLeft;
                            const atEdge = direction === 1 ? edge.end : edge.start;

                            return (
                                <button
                                    key={direction}
                                    type="button"
                                    aria-label={direction === 1 ? "Next review" : "Previous review"}
                                    aria-controls="reviews-track"
                                    aria-disabled={atEdge}
                                    onClick={() => move(direction)}
                                    className={cn(
                                        "grid h-14 w-14 place-items-center rounded-full border border-plum/45 transition-colors duration-300",
                                        atEdge
                                            ? "cursor-default opacity-40"
                                            : "hover:border-plum hover:bg-plum hover:text-cream"
                                    )}
                                >
                                    <Icon aria-hidden="true" className="h-5 w-5" />
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* The row runs to both screen edges; its first card lines up with the heading. */}
            <ul
                id="reviews-track"
                ref={track}
                tabIndex={0}
                aria-labelledby="reviews-title"
                className="mt-9 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto overscroll-x-contain px-5 py-2 [scrollbar-width:none] sm:scroll-px-10 sm:gap-6 sm:px-10 lg:mt-12 lg:scroll-px-[max(4rem,calc((100%-1440px)/2+4rem))] lg:px-[max(4rem,calc((100%-1440px)/2+4rem))] [&::-webkit-scrollbar]:hidden"
            >
                {GOOGLE_REVIEWS.map((review) => (
                    <li
                        key={review.name}
                        className="w-[86%] shrink-0 snap-start sm:w-[460px] lg:w-[540px]"
                    >
                        <figure className="flex h-full flex-col justify-between gap-8 rounded-[28px] bg-cream p-6 sm:p-9">
                            <blockquote
                                cite={CLINIC.reviewsUrl}
                                className={cn(
                                    "whitespace-pre-line font-display tracking-[-0.01em]",
                                    getQuoteSize(review.text)
                                )}
                            >
                                {review.text}
                            </blockquote>
                            <figcaption className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-plum/15 pt-5">
                                <span className="text-[15px] font-semibold">
                                    {review.name}
                                </span>
                                <span
                                    role="img"
                                    aria-label={`${review.stars} out of 5 stars`}
                                    className="flex gap-1 text-gild"
                                >
                                    {Array.from({ length: 5 }, (_, star) => (
                                        <Star
                                            key={star}
                                            aria-hidden="true"
                                            className={cn(
                                                "h-4 w-4",
                                                star < review.stars
                                                    ? "fill-current"
                                                    : "text-plum/35"
                                            )}
                                        />
                                    ))}
                                </span>
                            </figcaption>
                        </figure>
                    </li>
                ))}
            </ul>
        </section>
    );
}
