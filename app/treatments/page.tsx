import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowDown,
    ArrowUpRight,
    MessageCircle,
} from "lucide-react";

import TreatmentDirectory from "@/components/treatment-directory";
import { createPageMetadata } from "@/lib/seo";
import { CLINIC, createWhatsAppUrl } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { TREATMENT_MEDIA } from "@/lib/treatment-media";
import { TREATMENT_EDITORIAL } from "@/lib/treatment-editorial";
import {
    TREATMENT_CATEGORIES,
    TREATMENT_STATS,
} from "@/lib/treatments";

import styles from "./treatments.module.css";

export const metadata: Metadata = createPageMetadata({
    title: `Skin, Hair & Laser Treatments in ${CLINIC.city} | Elysèa`,
    description: `Explore skin, hair and laser treatments at ${CLINIC.name} in ${CLINIC.city}, including acne care, hair fall assessment, laser hair reduction and facials.`,
    pathname: "/treatments",
});

const container =
    "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";

const eyebrow =
    "text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-text";

export default function TreatmentsPage() {
    return (
        <div className="relative bg-porcelain text-plum">

            {/* 01 — Editorial hero */}
            <header className={styles.heroShell}>
                <div className={styles.heroStage}>

                    {/* Cinematic photographic canvas */}
                    <div className={styles.heroMedia}>
                        <Image
                            src={
                                TREATMENT_MEDIA["medical-facials"]?.src ??
                                CLINIC_MEDIA.receptionWide
                            }
                            alt=""
                            fill
                            priority
                            sizes="(min-width: 1024px) 75vw, 100vw"
                            className={styles.heroImage}
                            style={{
                                objectPosition:
                                    TREATMENT_MEDIA["medical-facials"]?.position ??
                                    "center",
                            }}
                        />
                    </div>

                    {/* Cinematic lighting */}
                    <div
                        aria-hidden="true"
                        className={styles.heroLighting}
                    />

                    <div className={styles.heroInner}>

                        <div className={styles.heroContent}>

                            <div className={styles.heroEyebrow}>
                                <span aria-hidden="true" />
                                The Elysèa treatment collection
                            </div>

                            <h1 className={styles.heroTitle}>
                                <span className={styles.titleMask}>
                                    <span className={styles.titleLine}>
                                        Treatments,
                                    </span>
                                </span>

                                <span className={styles.titleMask}>
                                    <span
                                        className={
                                            styles.titleLine +
                                            " " +
                                            styles.titleAccent
                                        }
                                    >
                                        made personal.
                                    </span>
                                </span>
                            </h1>

                            <p className={styles.heroDescription}>
                                Thoughtfully considered aesthetic care
                                for your skin, hair and individual
                                concerns. Explore the possibilities
                                and discover an approach centred
                                around you.
                            </p>

                            <div className={styles.heroActions}>
                                <a
                                    href="#treatment-collection"
                                    className={styles.primaryAction}
                                >
                                    Explore treatments
                                    <ArrowDown
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                    />
                                </a>

                                <a
                                    href="#treatment-directory"
                                    className={styles.secondaryAction}
                                >
                                    Find a treatment
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                    />
                                </a>
                            </div>

                        </div>

                        <div className={styles.heroFooter}>

                            <dl className={styles.heroStats}>
                                <div className={styles.stat}>
                                    <dd>
                                        {String(
                                            TREATMENT_STATS.categoryCount
                                        ).padStart(2, "0")}
                                    </dd>
                                    <dt>Treatment categories</dt>
                                </div>

                                <div className={styles.stat}>
                                    <dd>
                                        {TREATMENT_STATS.serviceCount}
                                    </dd>
                                    <dt>Treatments</dt>
                                </div>
                            </dl>

                            <div className={styles.heroLocation}>
                                <span className={styles.locationLine} />
                                <div>
                                    <span>Elysèa Aesthetics</span>
                                    <span>{CLINIC.cityRegion}</span>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </header>

            {/* 02 — Photographic collection */}
            <section
                id="treatment-collection"
                aria-labelledby="collection-title"
                className="scroll-mt-28 border-y border-plum/10 bg-cream py-16 sm:py-24 lg:py-28"
            >
                <div className={container}>
                    <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
                        <div className="lg:col-span-7">
                            <p className={eyebrow}>
                                Discover your options
                            </p>

                            <h2
                                id="collection-title"
                                className="mt-4 font-display text-[clamp(2.6rem,5vw,4.5rem)] font-medium leading-[1.03] tracking-[-0.035em]"
                            >
                                The collection.
                                <span className="block italic text-copper-text">
                                    Considered care.
                                </span>
                            </h2>
                        </div>

                        <p className="max-w-md text-[15px] leading-[1.85] text-plum/80 lg:col-span-5 lg:justify-self-end">
                            Explore our six treatment categories,
                            each focused on different aesthetic
                            concerns and individual care needs.
                        </p>
                    </div>

                    <ul className="grid grid-cols-1 gap-x-8 gap-y-14 lg:grid-cols-12 lg:gap-y-20">
                        {TREATMENT_CATEGORIES.map((category, index) => {
                            const media = TREATMENT_MEDIA[category.slug];
                            const editorial =
                                TREATMENT_EDITORIAL[category.slug];

                            const wide = [0, 3, 4].includes(index);

                            return (
                                <li
                                    key={category.slug}
                                    className={
                                        wide
                                            ? "lg:col-span-7"
                                            : "lg:col-span-5"
                                    }
                                >
                                    <Link
                                        href={category.href}
                                        className="group block rounded-[24px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-copper-text"
                                    >
                                        <div className="relative aspect-[16/11] overflow-hidden rounded-[24px] bg-sand sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(250px,29vw,420px)]">
                                            <Image
                                                src={
                                                    media?.src ??
                                                    CLINIC_MEDIA.receptionWide
                                                }
                                                alt=""
                                                fill
                                                sizes={
                                                    wide
                                                        ? "(min-width:1024px) 55vw, 100vw"
                                                        : "(min-width:1024px) 40vw, 100vw"
                                                }
                                                className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
                                                style={{
                                                    objectPosition:
                                                        media?.position ??
                                                        "center",
                                                }}
                                            />

                                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/30 to-transparent" />

                                            <span
                                                aria-hidden="true"
                                                className="absolute bottom-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-cream text-plum transition-colors group-hover:bg-plum group-hover:text-cream sm:h-14 sm:w-14"
                                            >
                                                <ArrowUpRight className="h-5 w-5" />
                                            </span>
                                        </div>

                                        <div className="mt-6 border-b border-plum/15 pb-6">
                                            <div className="flex items-center justify-between gap-4">
                                                <p className={eyebrow}>
                                                    {category.number}
                                                    {" / "}
                                                    {category.subtitle}
                                                </p>

                                                <span className="shrink-0 text-xs text-plum/75">
                                                    {category.serviceCount} services
                                                </span>
                                            </div>

                                            <h3 className="mt-3 font-display text-3xl font-medium tracking-[-0.025em] transition-colors group-hover:text-copper-text sm:text-4xl">
                                                {category.name}
                                            </h3>

                                            <p className="mt-3 max-w-xl text-sm leading-relaxed text-plum/80">
                                                {editorial?.description ??
                                                    category.subtitle}
                                            </p>

                                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                                                {editorial?.action ??
                                                    "Explore category"}
                                                <ArrowUpRight
                                                    aria-hidden="true"
                                                    className="h-4 w-4"
                                                />
                                            </span>
                                        </div>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </section>

            {/* 03 — Searchable treatment index */}
            <TreatmentDirectory />

            {/* 04 — Consultation */}
            <section
                aria-labelledby="consultation-title"
                className="relative overflow-hidden bg-plum py-16 text-cream sm:py-24 lg:py-28"
            >
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-40 -top-48 h-[620px] w-[620px] rounded-full border border-cream/10"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-28 -top-36 h-[500px] w-[500px] rounded-full border border-cream/10"
                />

                <div className={`${container} relative grid gap-10 lg:grid-cols-12 lg:items-end`}>
                    <div className="lg:col-span-7">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gild">
                            Your next step
                        </p>

                        <h2
                            id="consultation-title"
                            className="mt-5 font-display text-[clamp(2.8rem,5vw,4.8rem)] font-medium leading-[1.05] tracking-[-0.04em]"
                        >
                            Not sure where
                            <span className="block italic text-gild">
                                to begin?
                            </span>
                        </h2>
                    </div>

                    <div className="lg:col-span-5">
                        <p className="max-w-lg text-[15px] leading-[1.85] text-cream/85">
                            Every individual has different concerns.
                            Speak with our clinic about the available
                            treatment options, suitability and
                            consultation process.
                        </p>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link
                                href="/contact"
                                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-plum transition-colors hover:bg-sand"
                            >
                                Enquire about a consultation
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />
                            </Link>

                            <a
                                href={createWhatsAppUrl()}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-cream/40 px-6 py-3 text-sm font-semibold transition-colors hover:bg-cream/10"
                            >
                                <MessageCircle
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
