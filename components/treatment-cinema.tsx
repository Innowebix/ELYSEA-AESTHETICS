"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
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
import { EASE_OUT } from "@/components/motion";

const categories = TREATMENT_CATEGORIES;
/** Viewport-heights of scroll per category — higher = slower */
const SCROLL_PER = 85;

function getMedia(slug: string) {
    return (
        TREATMENT_MEDIA[slug] ?? {
            src: CLINIC_MEDIA.receptionWide,
            position: "center",
        }
    );
}

function Header() {
    return (
        <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-copper" />
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-text">
                        Treatments
                    </p>
                </div>
                <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4rem)] font-medium leading-[1.05] tracking-[-0.035em] text-plum">
                    The collection.
                </h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-plum/70">
                    {TREATMENT_STATS.serviceCount} services across{" "}
                    {TREATMENT_STATS.categoryCount} categories. Scroll to move
                    through each — then enquire with the clinic.
                </p>
            </div>
            <Link
                href="/treatments"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-plum transition-colors hover:text-copper-text"
            >
                View all treatments
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </Link>
        </div>
    );
}

export default function TreatmentCinema() {
    const reduced = useReducedMotion();
    const [active, setActive] = useState(0);
    const pinWrap = useRef<HTMLDivElement>(null);
    const category = categories[active];
    const media = getMedia(category.slug);
    const editorial =
        TREATMENT_EDITORIAL[category.slug] ?? {
            description: category.subtitle,
            action: "Explore",
        };

    useEffect(() => {
        if (reduced || !pinWrap.current) return;
        if (typeof window === "undefined") return;
        if (!window.matchMedia("(min-width: 1024px)").matches) return;

        gsap.registerPlugin(ScrollTrigger);

        const ctx = gsap.context(() => {
            ScrollTrigger.create({
                trigger: pinWrap.current,
                start: "top top+=72",
                end: () => `+=${categories.length * SCROLL_PER}%`,
                pin: true,
                scrub: 0.65,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    // Map progress evenly across all categories
                    const i = Math.min(
                        categories.length - 1,
                        Math.floor(self.progress * categories.length)
                    );
                    setActive(i);
                },
            });
        }, pinWrap);

        return () => ctx.revert();
    }, [reduced]);

    return (
        <section className="bg-porcelain">
            <div className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-10 sm:pt-20 lg:px-16">
                <Header />
            </div>

            {/* MOBILE: cards */}
            <div className="mx-auto mt-10 max-w-[1440px] px-5 pb-16 sm:px-10 lg:hidden">
                <ul className="grid gap-5 sm:grid-cols-2">
                    {categories.map((cat, index) => {
                        const m = getMedia(cat.slug);
                        const ed =
                            TREATMENT_EDITORIAL[cat.slug] ?? {
                                description: cat.subtitle,
                                action: "Explore",
                            };
                        return (
                            <motion.li
                                key={cat.slug}
                                initial={reduced ? false : { opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{
                                    duration: 0.45,
                                    delay: Math.min(index * 0.04, 0.16),
                                    ease: EASE_OUT,
                                }}
                            >
                                <Link
                                    href={cat.href}
                                    className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-cream ring-1 ring-plum/5"
                                >
                                    <div className="relative aspect-[16/11] overflow-hidden bg-sand">
                                        <Image
                                            src={m.src}
                                            alt=""
                                            fill
                                            sizes="(min-width:640px) 45vw, 100vw"
                                            className="object-cover"
                                            style={{ objectPosition: m.position }}
                                        />
                                        <span className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-plum">
                                            {cat.services.length} services
                                        </span>
                                    </div>
                                    <div className="flex flex-1 flex-col p-5">
                                        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-copper-text">
                                            {cat.subtitle}
                                        </p>
                                        <h3 className="mt-2 font-display text-xl text-plum">
                                            {cat.name}
                                        </h3>
                                        <p className="mt-2 flex-1 text-sm leading-relaxed text-plum/65">
                                            {ed.description}
                                        </p>
                                        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-plum">
                                            {ed.action}
                                            <ArrowUpRight className="h-4 w-4" />
                                        </span>
                                    </div>
                                </Link>
                            </motion.li>
                        );
                    })}
                </ul>
            </div>

            {/* DESKTOP: pinned stage, scroll advances 01→06 evenly */}
            <div className="relative mx-auto mt-12 hidden max-w-[1440px] px-10 pb-8 lg:block lg:px-16">
                <div
                    ref={pinWrap}
                    className="grid grid-cols-12 items-center gap-10 py-6 xl:gap-14"
                >
                    {/* Index */}
                    <nav className="col-span-6" aria-label="Treatment categories">
                        <ul className="divide-y divide-plum/10 border-y border-plum/10">
                            {categories.map((cat, i) => {
                                const isActive = i === active;
                                return (
                                    <li key={cat.slug}>
                                        <div
                                            className={`flex items-baseline justify-between gap-4 py-5 transition-colors duration-300 ${
                                                isActive
                                                    ? "text-plum"
                                                    : "text-plum/35"
                                            }`}
                                        >
                                            <span className="flex items-baseline gap-4">
                                                <span className="font-display text-xs text-copper/45">
                                                    {String(i + 1).padStart(2, "0")}
                                                </span>
                                                <span className="font-display text-[1.5rem] leading-tight tracking-[-0.02em] xl:text-[1.65rem]">
                                                    {cat.name}
                                                </span>
                                            </span>
                                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-plum/30">
                                                {cat.services.length}
                                            </span>
                                        </div>
                                    </li>
                                );
                            })}
                        </ul>
                        <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.16em] text-plum/35">
                            {String(active + 1).padStart(2, "0")} /{" "}
                            {String(categories.length).padStart(2, "0")}
                        </p>
                    </nav>

                    {/* Stage — full-bleed image in card */}
                    <div className="col-span-6">
                        <div className="ml-auto w-full max-w-xl overflow-hidden rounded-[1.5rem] bg-cream ring-1 ring-plum/5">
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={category.slug}
                                        initial={
                                            reduced
                                                ? false
                                                : { opacity: 0.35 }
                                        }
                                        animate={{ opacity: 1 }}
                                        exit={reduced ? undefined : { opacity: 0 }}
                                        transition={{ duration: 0.35, ease: EASE_OUT }}
                                        className="absolute inset-0"
                                    >
                                        <Image
                                            src={media.src}
                                            alt=""
                                            fill
                                            sizes="50vw"
                                            className="object-cover"
                                            style={{
                                                objectPosition: media.position,
                                            }}
                                            priority
                                        />
                                    </motion.div>
                                </AnimatePresence>
                            </div>

                            <div className="px-7 py-6">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-copper-text">
                                    {category.subtitle}
                                </p>
                                <h3 className="mt-1.5 font-display text-2xl text-plum">
                                    {category.name}
                                </h3>
                                <p className="mt-2 max-w-md text-sm leading-relaxed text-plum/65">
                                    {editorial.description}
                                </p>
                                <Link
                                    href={category.href}
                                    className="group mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-ink"
                                >
                                    {editorial.action}
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                    />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
