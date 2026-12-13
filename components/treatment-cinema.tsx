"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
    TREATMENT_CATEGORIES,
    TREATMENT_STATS,
} from "@/lib/treatments";
import { TREATMENT_MEDIA } from "@/lib/treatment-media";
import { TREATMENT_EDITORIAL } from "@/lib/treatment-editorial";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { Magnetic } from "@/components/motion";
import { Sparkle } from "@/components/primitives";

const categories = TREATMENT_CATEGORIES;

/** Scroll distance per chapter — higher = less sensitive */
const SCROLL_PER_CHAPTER = 140; // % of viewport height per chapter

function getMedia(slug: string) {
    return (
        TREATMENT_MEDIA[slug] ?? {
            src: CLINIC_MEDIA.receptionWide,
            position: "center",
        }
    );
}

export default function TreatmentCinema() {
    const reduced = useReducedMotion();
    const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
    const root = useRef<HTMLElement>(null);
    const pin = useRef<HTMLDivElement>(null);
    const progress = useRef<HTMLDivElement>(null);
    const [active, setActive] = useState(0);

    useEffect(() => {
        if (reduced || !root.current || !pin.current) return;

        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            const panels = gsap.utils.toArray<HTMLElement>(
                "[data-chapter-panel]"
            );
            const images = gsap.utils.toArray<HTMLElement>(
                "[data-chapter-image]"
            );
            const copies = gsap.utils.toArray<HTMLElement>(
                "[data-chapter-copy]"
            );

            gsap.set(panels, { autoAlpha: 0 });
            gsap.set(panels[0], { autoAlpha: 1 });
            gsap.set(images, { scale: 1.1, yPercent: 6 });
            gsap.set(images[0], { scale: 1, yPercent: 0 });
            gsap.set(copies, { y: 28, autoAlpha: 0 });
            gsap.set(copies[0], { y: 0, autoAlpha: 1 });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: pin.current,
                    // Clear fixed navbar (~88px)
                    start: "top top",
                    // Long distance = low sensitivity
                    end: () =>
                        `+=${categories.length * SCROLL_PER_CHAPTER}%`,
                    pin: true,
                    // Higher scrub = smoother, less twitchy
                    scrub: 1.15,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        const raw = self.progress * categories.length;
                        // Hold each chapter longer at the edges of its segment
                        const idx = Math.min(
                            categories.length - 1,
                            Math.floor(raw)
                        );
                        setActive(idx);
                        if (progress.current) {
                            gsap.set(progress.current, {
                                scaleX: self.progress,
                            });
                        }
                    },
                },
            });

            // One full timeline unit per chapter (except first)
            panels.forEach((_, i) => {
                if (i === 0) return;

                // Crossfade panels
                tl.to(
                    panels[i - 1],
                    { autoAlpha: 0, duration: 0.45, ease: "power1.inOut" },
                    i
                );
                tl.fromTo(
                    panels[i],
                    { autoAlpha: 0 },
                    { autoAlpha: 1, duration: 0.45, ease: "power1.inOut" },
                    i
                );

                // Image lens settle
                tl.fromTo(
                    images[i],
                    { scale: 1.12, yPercent: 8 },
                    {
                        scale: 1,
                        yPercent: 0,
                        duration: 0.85,
                        ease: "power2.out",
                    },
                    i
                );

                // Copy enter
                tl.fromTo(
                    copies[i],
                    { y: 32, autoAlpha: 0 },
                    {
                        y: 0,
                        autoAlpha: 1,
                        duration: 0.6,
                        ease: "power3.out",
                    },
                    i + 0.12
                );

                // Previous copy exit
                tl.to(
                    copies[i - 1],
                    {
                        y: -18,
                        autoAlpha: 0,
                        duration: 0.4,
                        ease: "power1.in",
                    },
                    i
                );
            });

            // Extra hold at the end so last chapter doesn't feel rushed
            tl.to({}, { duration: 0.35 });
        }, root);

        return () => ctx.revert();
    }, [reduced]);

    return (
        <section
            ref={root}
            aria-labelledby={`${uid}-heading`}
            className="relative bg-porcelain"
        >
            {/* Compact intro */}
            <header className="mx-auto max-w-[1440px] px-5 pt-12 sm:px-10 sm:pt-14 lg:px-16">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-copper/20 pb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-copper-text">
                    <span className="inline-flex items-center gap-2">
                        The collection
                        <Sparkle className="h-3 w-3 text-gild" />
                    </span>
                    <span>03 / Treatments</span>
                </div>

                <div className="flex flex-col gap-4 py-8 sm:flex-row sm:items-end sm:justify-between sm:py-9">
                    <div className="max-w-2xl">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-copper-text">
                            Explore your possibilities
                        </p>
                        <h2
                            id={`${uid}-heading`}
                            className="mt-2 font-display text-[clamp(2.4rem,5vw,4.4rem)] font-medium leading-[1.05] tracking-[-0.045em] text-plum"
                        >
                            Many possibilities.
                            <span className="italic text-copper-text">
                                {" "}
                                One place to begin.
                            </span>
                        </h2>
                        <p className="mt-3 max-w-lg text-sm leading-relaxed text-plum/70">
                            {TREATMENT_STATS.serviceCount} services ·{" "}
                            {TREATMENT_STATS.categoryCount} collections.
                            Scroll slowly — each chapter holds its place.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                        <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-copper-text">
                            <ArrowDown
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                            />
                            Pin · scroll chapters
                        </span>
                        <Link
                            href="/treatments"
                            className="group inline-flex items-center gap-2 text-sm font-semibold text-plum hover:text-copper-text"
                        >
                            Full directory
                            <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </Link>
                    </div>
                </div>
            </header>

            {/* PINNED CINEMATIC STAGE */}
            {!reduced ? (
                <div
                    ref={pin}
                    className="relative h-svh overflow-hidden bg-sand"
                >
                    {/* Progress */}
                    <div className="absolute inset-x-0 top-0 z-30 h-[2px] bg-plum/10">
                        <div
                            ref={progress}
                            className="h-full origin-left scale-x-0 bg-gradient-to-r from-copper via-rose to-gild"
                        />
                    </div>

                    {/* Dots */}
                    <div className="absolute bottom-6 left-5 z-30 flex items-center gap-2 sm:left-10 lg:left-16">
                        {categories.map((cat, i) => (
                            <div
                                key={cat.slug}
                                className={`h-1 rounded-full transition-all duration-500 ${
                                    i === active
                                        ? "w-9 bg-copper"
                                        : "w-2.5 bg-cream/40"
                                }`}
                            />
                        ))}
                    </div>

                    <div className="absolute bottom-6 right-5 z-30 sm:right-10 lg:right-16">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/70">
                            {String(active + 1).padStart(2, "0")} /{" "}
                            {String(categories.length).padStart(2, "0")}
                        </p>
                    </div>

                    {categories.map((category, index) => {
                        const media = getMedia(category.slug);
                        const editorial =
                            TREATMENT_EDITORIAL[category.slug] ?? {
                                description: category.subtitle,
                                action: "Explore treatments",
                            };

                        return (
                            <div
                                key={category.slug}
                                data-chapter-panel
                                className="absolute inset-0"
                            >
                                <div className="absolute inset-0">
                                    <div
                                        data-chapter-image
                                        className="absolute inset-0 will-change-transform"
                                    >
                                        <Image
                                            src={media.src}
                                            alt=""
                                            fill
                                            sizes="100vw"
                                            className="object-cover"
                                            style={{
                                                objectPosition: media.position,
                                            }}
                                            priority={index === 0}
                                        />
                                    </div>
                                    {/* Lighter veil so photo stays rich */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/25 to-transparent" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-ink/15" />
                                </div>

                                <div className="relative z-10 flex h-full items-center">
                                    <div
                                        data-chapter-copy
                                        className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16"
                                    >
                                        <div className="max-w-xl">
                                            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-cream/65">
                                                Chapter{" "}
                                                {String(index + 1).padStart(
                                                    2,
                                                    "0"
                                                )}{" "}
                                                · {category.subtitle}
                                            </p>

                                            <h3 className="mt-3 font-display text-[clamp(2.8rem,6vw,5.4rem)] font-medium leading-[0.98] tracking-[-0.045em] text-cream">
                                                {category.name}
                                            </h3>

                                            <p className="mt-5 max-w-md text-[15px] leading-[1.8] text-cream/80 sm:text-base">
                                                {editorial.description}
                                            </p>

                                            <ul className="mt-6 flex flex-wrap gap-2">
                                                {category.services
                                                    .slice(0, 5)
                                                    .map((service) => (
                                                        <li
                                                            key={service.id}
                                                            className="rounded-full border border-cream/25 bg-cream/10 px-3 py-1.5 text-xs font-medium text-cream/90 backdrop-blur-sm"
                                                        >
                                                            {service.name}
                                                        </li>
                                                    ))}
                                            </ul>

                                            <div className="mt-8">
                                                <Magnetic strength={0.12}>
                                                    <Link
                                                        href={category.href}
                                                        className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-plum transition-colors hover:bg-white"
                                                    >
                                                        {editorial.action}
                                                        <ArrowUpRight
                                                            aria-hidden="true"
                                                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                                        />
                                                    </Link>
                                                </Magnetic>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            ) : (
                /* Reduced motion: static stack */
                <div>
                    {categories.map((category, index) => {
                        const media = getMedia(category.slug);
                        const editorial =
                            TREATMENT_EDITORIAL[category.slug] ?? {
                                description: category.subtitle,
                                action: "Explore treatments",
                            };
                        return (
                            <article
                                key={category.slug}
                                className="border-t border-copper/15"
                            >
                                <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-12 sm:px-10 lg:grid-cols-2 lg:items-center lg:px-16">
                                    <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-sand">
                                        <Image
                                            src={media.src}
                                            alt=""
                                            fill
                                            className="object-cover"
                                            style={{
                                                objectPosition: media.position,
                                            }}
                                            sizes="(min-width:1024px) 45vw, 100vw"
                                        />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-copper-text">
                                            Chapter{" "}
                                            {String(index + 1).padStart(2, "0")}
                                        </p>
                                        <h3 className="mt-2 font-display text-4xl text-plum">
                                            {category.name}
                                        </h3>
                                        <p className="mt-4 text-plum/75">
                                            {editorial.description}
                                        </p>
                                        <Link
                                            href={category.href}
                                            className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-cream"
                                        >
                                            {editorial.action}
                                            <ArrowUpRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}

            <div className="border-t border-copper/15 px-5 py-12 text-center sm:py-14">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-copper-text">
                    Ready when you are
                </p>
                <p className="mx-auto mt-3 max-w-lg font-display text-2xl text-plum sm:text-3xl">
                    Find the treatment that fits — then enquire directly.
                </p>
                <Link
                    href="/treatments"
                    className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-cream hover:bg-ink"
                >
                    Browse all {TREATMENT_STATS.serviceCount} treatments
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>
            </div>
        </section>
    );
}
