"use client";

import type { CSSProperties, FocusEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { TREATMENT_MEDIA } from "@/lib/treatment-media";
import { TREATMENT_CATEGORIES, TREATMENT_STATS } from "@/lib/treatments";

import styles from "./treatment-index.module.css";

/** Each card is a shade deeper than the one it covers. */
const TONES = ["blush", "sand", "petal", "wine", "plum", "ink"] as const;

/**
 * A pinned card counts as visible to the browser even when later cards lie on
 * top of it. Someone moving through the links by keyboard would lose sight of
 * the focused link, so the page returns to the place where its card is free.
 */
function uncover(event: FocusEvent<HTMLElement>) {
    if (!event.target.matches(":focus-visible")) return;

    const card = event.currentTarget;
    const marker = card.previousElementSibling;
    const style = getComputedStyle(card);
    if (!marker || style.position !== "sticky") return;

    window.scrollTo({
        top:
            window.scrollY +
            marker.getBoundingClientRect().top -
            parseFloat(style.top),
        behavior: "instant",
    });
}

/** One card for each treatment area. They pin and stack while scrolling. */
export default function TreatmentIndex() {
    return (
        <section
            aria-labelledby="treatments-title"
            className="bg-cream py-16 text-plum sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-[1440px] px-3 sm:px-10 lg:px-16">
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-2 sm:px-0">
                    <div>
                        <h2
                            id="treatments-title"
                            className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                        >
                            What would you like help with?
                        </h2>
                        <p className="mt-4 max-w-lg text-base leading-relaxed text-plum/80">
                            {TREATMENT_STATS.serviceCount} treatments in{" "}
                            {TREATMENT_STATS.categoryCount} areas. Choose one to see
                            what the clinic offers.
                        </p>
                    </div>
                    <Link
                        href="/treatments"
                        className="inline-flex min-h-11 items-center text-[15px] font-semibold underline decoration-plum/35 underline-offset-[6px] transition-colors hover:text-wine hover:decoration-wine"
                    >
                        Search all treatments
                    </Link>
                </div>

                <div
                    className={styles.stack}
                    style={{ "--count": TREATMENT_CATEGORIES.length } as CSSProperties}
                >
                    {TREATMENT_CATEGORIES.map((category, index) => {
                        const media = TREATMENT_MEDIA[category.slug] ?? {
                            src: CLINIC_MEDIA.receptionWide,
                            position: "center",
                        };
                        const order = {
                            "--index": index,
                            "--marker": `--card-${index}`,
                            "--next": `--card-${index + 1}`,
                        } as CSSProperties;

                        return [
                            // Marks where the card sits before it is pinned.
                            <span
                                key={`${category.slug}-marker`}
                                aria-hidden="true"
                                className={styles.marker}
                                style={order}
                            />,
                            <article
                                key={category.slug}
                                aria-labelledby={`area-${category.slug}`}
                                className={styles.slot}
                                style={order}
                                onFocus={uncover}
                            >
                                <div
                                    className={styles.card}
                                    data-tone={TONES[index % TONES.length]}
                                >
                                    <div className={styles.words}>
                                        <h3 id={`area-${category.slug}`}>
                                            <Link href={category.href} className={styles.area}>
                                                <span>{category.name}</span>
                                                <span aria-hidden="true" className={styles.arrow}>
                                                    <ArrowRight className="h-5 w-5" />
                                                </span>
                                            </Link>
                                        </h3>
                                        <ul className={styles.treatments}>
                                            {category.services.map((service) => (
                                                <li key={service.id}>
                                                    <Link href={service.href}>{service.name}</Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className={styles.photo}>
                                        <Image
                                            src={media.src}
                                            alt=""
                                            fill
                                            sizes="(min-width: 1024px) 60vw, 100vw"
                                            className="object-cover"
                                            style={{ objectPosition: media.position }}
                                        />
                                    </div>
                                </div>
                            </article>,
                        ];
                    })}
                </div>
            </div>
        </section>
    );
}
