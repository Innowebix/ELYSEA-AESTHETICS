"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { TREATMENT_CATEGORIES } from "@/lib/treatments";
import { TREATMENT_MEDIA } from "@/lib/treatment-media";

import styles from "./treatment-edit.module.css";

const featured = TREATMENT_CATEGORIES.flatMap(
    (category) =>
        category.services.slice(0, 1).map((service) => ({
            category,
            service,
            media: TREATMENT_MEDIA[category.slug],
        }))
);

export default function TreatmentEdit() {
    const root = useRef<HTMLElement>(null);

    useEffect(() => {
        const element = root.current;

        if (!element) return;

        gsap.registerPlugin(ScrollTrigger);

        const media = gsap.matchMedia(element);

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const index = element.querySelector(
                    "[data-edit-index]"
                );

                const rail = element.querySelector(
                    "[data-edit-rail]"
                );

                // Continuous copper navigation line.

                if (index && rail) {
                    gsap.fromTo(
                        rail,
                        {
                            scaleY: 0,
                            transformOrigin: "top center",
                        },
                        {
                            scaleY: 1,
                            ease: "none",
                            scrollTrigger: {
                                trigger: index,
                                start: "top 80%",
                                end: "bottom 55%",
                                scrub: 0.7,
                            },
                        }
                    );
                }

                // Independent editorial row choreography.

                const rows =
                    element.querySelectorAll<HTMLElement>(
                        "[data-edit-row]"
                    );

                rows.forEach((row) => {
                    const photograph = row.querySelector(
                        "[data-edit-photograph]"
                    );

                    const rule = row.querySelector(
                        "[data-edit-rule]"
                    );

                    const number = row.querySelector(
                        "[data-edit-number]"
                    );

                    const timeline = gsap.timeline({
                        scrollTrigger: {
                            trigger: row,
                            start: "top 95%",
                            end: "center 65%",
                            scrub: 0.6,
                        },
                    });

                    if (photograph) {
                        timeline.fromTo(
                            photograph,
                            {
                                scale: 0.94,
                                y: 8,
                            },
                            {
                                scale: 1,
                                y: 0,
                                ease: "none",
                            },
                            0
                        );
                    }

                    if (rule) {
                        timeline.fromTo(
                            rule,
                            {
                                scaleX: 0,
                                transformOrigin: "left center",
                            },
                            {
                                scaleX: 1,
                                ease: "none",
                            },
                            0
                        );
                    }

                    if (number) {
                        timeline.fromTo(
                            number,
                            {
                                y: 8,
                            },
                            {
                                y: 0,
                                ease: "none",
                            },
                            0
                        );
                    }
                });
            }
        );

        return () => media.revert();
    }, []);

    return (
        <section
            ref={root}
            aria-labelledby="treatment-edit-heading"
            className={styles.section}
        >
            <div className={styles.container}>

                {/* Editorial chapter introduction */}

                <div className={styles.chapter}>
                    <span>The Elysèa story</span>
                    <span>04 / The treatment edit</span>
                </div>

                <header className={styles.header}>

                    <div className={styles.eyebrow}>
                        <span aria-hidden="true" />
                        A closer look
                    </div>

                    <h2
                        id="treatment-edit-heading"
                        className={styles.heading}
                    >
                        Care, in
                        <em> detail.</em>
                    </h2>

                    <div className={styles.introduction}>
                        <p>
                            Explore a selection of individual
                            treatments from across the Elysèa
                            collection.
                        </p>

                        <ArrowDownRight
                            aria-hidden="true"
                            className={styles.headerArrow}
                        />
                    </div>
                </header>

                {/* Continuous editorial treatment index */}

                <div
                    data-edit-index
                    className={styles.index}
                >
                    <div
                        aria-hidden="true"
                        className={styles.rail}
                    >
                        <div
                            data-edit-rail
                            className={styles.railProgress}
                        />
                    </div>

                    {featured.map(
                        ({ category, service, media }, index) => (
                            <article
                                key={service.id}
                                data-edit-row
                                className={styles.entry}
                            >
                                <Link
                                    href={service.href}
                                    className={styles.row}
                                >
                                    {/* Editorial numbering */}

                                    <span
                                        data-edit-number
                                        aria-hidden="true"
                                        className={styles.number}
                                    >
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    {/* Treatment identity */}

                                    <div className={styles.identity}>

                                        <p className={styles.category}>
                                            {category.name}
                                        </p>

                                        <h3 className={styles.title}>
                                            {service.name}
                                        </h3>

                                        <span className={styles.discover}>
                                            Discover this treatment
                                        </span>

                                    </div>

                                    {/* Photographic window */}

                                    {media && (
                                        <div
                                            data-edit-photograph
                                            className={styles.photograph}
                                        >
                                            <div className={styles.imageFrame}>
                                                <Image
                                                    src={media.src}
                                                    alt=""
                                                    fill
                                                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 200px, 120px"
                                                    className={styles.image}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {/* Directional navigation */}

                                    <span
                                        aria-hidden="true"
                                        className={styles.arrow}
                                    >
                                        <ArrowUpRight />
                                    </span>
                                </Link>

                                <div
                                    aria-hidden="true"
                                    className={styles.rule}
                                >
                                    <span data-edit-rule />
                                </div>
                            </article>
                        )
                    )}
                </div>

                {/* Editorial closing statement */}

                <footer className={styles.footer}>

                    <div>
                        <p className={styles.footerLabel}>
                            Discover the complete collection
                        </p>

                        <p className={styles.footerHeading}>
                            Your care.
                            <em> Your possibilities.</em>
                        </p>

                        <p className={styles.disclosure}>
                            AI-generated category imagery is
                            used for illustration, not to depict
                            actual patients or treatment results.
                        </p>
                    </div>

                    <Link
                        href="/treatments"
                        className={styles.collectionLink}
                    >
                        Explore all treatments

                        <ArrowUpRight
                            aria-hidden="true"
                            className="h-5 w-5"
                        />
                    </Link>

                </footer>

            </div>
        </section>
    );
}
