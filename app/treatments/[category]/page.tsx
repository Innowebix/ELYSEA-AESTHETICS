import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
    ArrowDown,
    ArrowLeft,
    ArrowUpRight,
    MessageCircle,
    Plus,
} from "lucide-react";

import JsonLd from "@/components/json-ld";

import { CLINIC } from "@/lib/clinic";
import { createPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";
import { TREATMENT_MEDIA } from "@/lib/treatment-media";
import { TREATMENT_EDITORIAL } from "@/lib/treatment-editorial";

import {
    getCategoryRouteParams,
    getTreatmentCategory,
    TREATMENT_CATEGORIES,
} from "@/lib/treatments";

import styles from "./category.module.css";

interface PageProps {
    params: Promise<{
        category: string;
    }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return getCategoryRouteParams();
}

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { category: slug } = await params;
    const category = getTreatmentCategory(slug);

    if (!category) {
        notFound();
    }

    return createPageMetadata({
        title: TREATMENT_EDITORIAL[slug]?.title ??
            `${category.name} Treatments in ${CLINIC.city} | ${CLINIC.name}`,
        description:
            TREATMENT_EDITORIAL[slug]?.description ??
            `Explore ${category.name.toLowerCase()} services at ${CLINIC.name} in ${CLINIC.city}.`,
        pathname: category.href,
    });
}

const CATEGORY_ACCENTS: Readonly<Record<string, string>> = {
    "skin-concern": "Care for your skin.",
    "cosmetic-procedures": "A considered approach.",
    "medical-facials": "Beyond the surface.",
    hair: "Care from the roots.",
    laser: "Care with precision.",
    "minor-procedures": "Attention to detail.",
};

const container =
    "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";

const eyebrow =
    "text-[11px] font-semibold uppercase tracking-[0.20em] text-copper-text";

const consultationTopics = [
    {
        title: "Your concerns.",
        description:
            "Share your concerns, relevant history and what you would like to understand about the available treatments.",
    },
    {
        title: "Your options.",
        description:
            "Discuss treatment suitability, possible risks, alternatives and individual expectations with the clinician.",
    },
    {
        title: "Your next step.",
        description:
            "Ask about preparation, aftercare, availability and costs before deciding whether to proceed.",
    },
];

export default async function CategoryPage({
    params,
}: PageProps) {
    const { category: slug } = await params;
    const category = getTreatmentCategory(slug);

    if (!category) {
        notFound();
    }

    const media = TREATMENT_MEDIA[category.slug];
    const editorial = TREATMENT_EDITORIAL[category.slug];

    const otherCategories = TREATMENT_CATEGORIES.filter(
        (item) => item.slug !== category.slug
    );

    return (
        <div className="relative bg-porcelain text-plum">

            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", pathname: "/" },
                    {
                        name: "Treatments",
                        pathname: "/treatments",
                    },
                    {
                        name: category.name,
                        pathname: category.href,
                    },
                ])}
            />

            {/* 01 — Signature editorial masthead */}

            <header
                className={`${container} pb-16 pt-28 sm:pb-24 sm:pt-32 lg:pt-36`}
            >
                <nav
                    aria-label="Breadcrumb"
                    className="mb-10 flex flex-wrap items-center gap-3 text-xs font-medium text-plum/75"
                >
                    <Link href="/" className="hover:text-copper-text">
                        Home
                    </Link>

                    <span aria-hidden="true">/</span>

                    <Link
                        href="/treatments"
                        className="hover:text-copper-text"
                    >
                        Treatments
                    </Link>

                    <span aria-hidden="true">/</span>

                    <span aria-current="page">
                        {category.name}
                    </span>
                </nav>

                <div className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">

                    <div className={`${styles.masthead} lg:col-span-8`}>

                        <div className="flex items-center gap-3">
                            <span className="h-px w-9 bg-copper" />

                            <p className={eyebrow}>
                                The Elysèa collection / {category.number}
                            </p>
                        </div>

                        <h1 className="mt-6 font-display text-[clamp(3.2rem,7vw,7.5rem)] font-medium leading-[0.98] tracking-[-0.055em]">
                            {editorial?.heading ?? category.name}
                        </h1>

                        <p className="mt-3 font-display text-[clamp(1.9rem,3.8vw,4rem)] italic leading-[1.15] tracking-[-0.035em] text-copper-text">
                            {CATEGORY_ACCENTS[category.slug] ??
                                "Care, centred around you."}
                        </p>

                    </div>

                    <div className={`${styles.introduction} lg:col-span-4 lg:pb-2`}>

                        <p className="max-w-lg text-sm leading-[1.85] text-plum/80 sm:text-[15px]">
                            {editorial?.description ??
                                `Explore our ${category.name.toLowerCase()} services and discuss treatment suitability with our clinic.`}
                        </p>

                        <a
                            href="#category-treatments"
                            className="group mt-6 inline-flex min-h-12 items-center gap-5 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-ink"
                        >
                            Explore treatments

                            <ArrowDown
                                aria-hidden="true"
                                className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-y-1"
                            />
                        </a>

                    </div>

                </div>

                {/* Panoramic photographic canvas */}

                <figure className={`${styles.photograph} mt-10 sm:mt-14`}>

                    <div className="relative min-h-[360px] overflow-hidden rounded-[24px] bg-plum sm:min-h-[440px] sm:rounded-[32px] lg:min-h-[clamp(380px,42vw,600px)]">

                        {media && (
                            <Image
                                src={media.src}
                                alt=""
                                fill
                                priority
                                sizes="(min-width:1440px) 1312px, 100vw"
                                className={`${styles.heroImage} object-cover`}
                                style={{
                                    objectPosition: media.position,
                                }}
                            />
                        )}

                        <div
                            aria-hidden="true"
                            className={styles.heroLighting}
                        />

                        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-5 p-6 text-cream sm:p-10 lg:p-12">

                            <div>

                                <p className="text-[10px] font-semibold uppercase tracking-[0.20em] text-cream/90">
                                    The signature collections
                                </p>

                                <p className="mt-3 font-display text-3xl leading-tight sm:text-5xl">
                                    {category.subtitle}
                                </p>

                            </div>

                            <div className="flex items-center gap-4">

                                <span className="font-display text-5xl leading-none tracking-tight sm:text-7xl">
                                    {String(category.serviceCount).padStart(2, "0")}
                                </span>

                                <span className="max-w-[90px] text-[10px] font-medium uppercase leading-relaxed tracking-widest">
                                    Treatment options
                                </span>

                            </div>

                        </div>

                    </div>

                    <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[10px] font-medium uppercase tracking-[0.15em] text-plum/75">

                        <span>
                            Elysèa Aesthetics — Collection {category.number}
                        </span>

                        <span>{CLINIC.cityRegion}</span>

                    </figcaption>

                </figure>

            </header>

            {/* 02 — Editorial treatment showcase */}

            <section
                id="category-treatments"
                aria-labelledby="category-treatment-title"
                className="scroll-mt-28 border-y border-plum/10 bg-cream py-16 sm:py-24 lg:py-28"
            >
                <div className={container}>

                    <div className="mb-12 grid items-end gap-6 lg:grid-cols-12">

                        <div className="lg:col-span-8">

                            <p className={eyebrow}>
                                Discover the treatments
                            </p>

                            <h2
                                id="category-treatment-title"
                                className="mt-5 font-display text-[clamp(2.6rem,5.5vw,5rem)] font-medium leading-[1.03] tracking-[-0.04em]"
                            >
                                Different concerns.
                                <span className="block italic text-copper-text">
                                    Individual care.
                                </span>
                            </h2>

                        </div>

                        <p className="max-w-sm text-sm leading-[1.85] text-plum/80 lg:col-span-4 lg:justify-self-end">
                            Discover the available treatments in this collection.
                            Select a treatment to explore its details or enquire
                            about it directly with our clinic.
                        </p>

                    </div>

                    <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5">

                        {category.services.map((treatment, index) => {

                            const first = index === 0;

                            const last =
                                index === category.services.length - 1;

                            const wideLastDesktop =
                                last &&
                                (category.services.length + 1) % 3 === 2;

                            const wideLastTablet =
                                last &&
                                category.services.length % 2 === 0;

                            const span = first
                                ? "md:col-span-2"
                                : `${wideLastTablet ? "md:col-span-2" : ""} ${
                                    wideLastDesktop
                                        ? "xl:col-span-2"
                                        : "xl:col-span-1"
                                }`;

                            return (
                                <li
                                    key={treatment.id}
                                    className={`${span} h-full`}
                                >

                                    <article
                                        className={`${styles.treatmentTile} group relative flex h-full min-h-[230px] flex-col justify-between overflow-hidden rounded-[24px] p-6 sm:p-8 ${
                                            first
                                                ? "bg-plum text-cream"
                                                : "border border-plum/15 bg-porcelain text-plum"
                                        }`}
                                    >

                                        <div
                                            aria-hidden="true"
                                            className={`${styles.tileOrbit} ${
                                                first
                                                    ? "border-cream/10"
                                                    : "border-copper/15"
                                            }`}
                                        />

                                        <div>

                                            <div className="flex items-center justify-between gap-3">

                                                <p className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                                                    first
                                                        ? "text-gild"
                                                        : "text-copper-text"
                                                }`}>
                                                    Treatment
                                                </p>

                                                <Plus
                                                    aria-hidden="true"
                                                    className="h-5 w-5 opacity-50"
                                                />

                                            </div>

                                            <h3 className={`mt-6 max-w-xl font-display font-medium leading-[1.12] tracking-[-0.03em] ${
                                                first
                                                    ? "text-[clamp(2rem,4vw,3.7rem)]"
                                                    : "text-[clamp(1.7rem,2.5vw,2.35rem)]"
                                            }`}>

                                                <Link
                                                    href={treatment.href}
                                                    className={`${styles.tileLink} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4`}
                                                >
                                                    {treatment.name}
                                                </Link>

                                            </h3>

                                        </div>

                                        <div className={`relative mt-8 flex items-center justify-between gap-4 border-t pt-4 ${
                                            first
                                                ? "border-cream/20"
                                                : "border-plum/15"
                                        }`}>

                                            <span className="inline-flex items-center gap-3 text-sm font-semibold">

                                                Discover treatment

                                                <ArrowUpRight
                                                    aria-hidden="true"
                                                    className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                                                />

                                            </span>

                                            <a
                                                href={treatment.whatsappUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Enquire about ${treatment.name} on WhatsApp`}
                                                className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-colors ${
                                                    first
                                                        ? "border-cream/30 hover:bg-cream hover:text-plum"
                                                        : "border-plum/20 hover:bg-plum hover:text-cream"
                                                }`}
                                            >
                                                <MessageCircle
                                                    aria-hidden="true"
                                                    className="h-5 w-5"
                                                />
                                            </a>

                                        </div>

                                    </article>

                                </li>
                            );
                        })}

                    </ul>

                </div>

            </section>

            {/* 03 — Consultation guidance */}

            <section
                aria-labelledby="consultation-guide-title"
                className="relative py-16 sm:py-24 lg:py-32"
            >

                <div className={container}>

                    <div className="grid gap-10 lg:grid-cols-12 lg:gap-20">

                        <div className="lg:col-span-5">

                            <p className={eyebrow}>
                                Personalised attention
                            </p>

                            <h2
                                id="consultation-guide-title"
                                className="mt-5 font-display text-[clamp(2.7rem,5vw,4.8rem)] font-medium leading-[1.05] tracking-[-0.04em]"
                            >
                                It begins with
                                <span className="block italic text-copper-text">
                                    a conversation.
                                </span>
                            </h2>

                            <p className="mt-6 max-w-sm text-sm leading-[1.85] text-plum/80">
                                Understanding your individual concerns is an
                                important starting point. Here are some
                                topics you can discuss during a consultation.
                            </p>

                            <Link
                                href="/contact#travel"
                                className="mt-7 inline-flex min-h-12 items-center gap-4 rounded-full border border-plum/25 px-6 py-3 text-sm font-semibold transition-colors hover:bg-plum hover:text-cream"
                            >
                                Plan your visit to {CLINIC.city}

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />
                            </Link>

                        </div>

                        <div className="lg:col-span-7">

                            {(slug === "skin-concern" || slug === "hair") && (
                                <Link
                                    href={slug === "hair"
                                        ? "/insights/first-hair-consultation-bharuch"
                                        : "/insights/choosing-a-skin-clinic-bharuch"}
                                    className="mb-4 inline-flex min-h-12 items-center gap-2 text-sm font-semibold underline underline-offset-4"
                                >
                                    {slug === "hair" ? "Prepare for your first hair consultation" : "How to choose a skin clinic"}
                                    <ArrowUpRight aria-hidden="true" size={16} />
                                </Link>
                            )}

                            {(editorial?.questions ?? consultationTopics).map((topic, index) => (
                                <article
                                    key={topic.title}
                                    className="grid grid-cols-[48px_1fr] gap-4 border-t border-plum/15 py-7 sm:grid-cols-[80px_1fr] sm:gap-7 sm:py-9"
                                >

                                    <span className="font-display text-3xl italic text-copper-text sm:text-4xl">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <div>

                                        <h3 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
                                            {topic.title}
                                        </h3>

                                        <p className="mt-3 max-w-lg text-sm leading-[1.85] text-plum/80">
                                            {topic.description}
                                        </p>

                                    </div>

                                </article>
                            ))}

                            <div className="border-t border-plum/15" />

                        </div>

                    </div>

                </div>

            </section>

            {/* 04 — Explore other photographic collections */}

            <section
                aria-labelledby="other-collections-title"
                className="border-y border-plum/10 bg-cream py-16 sm:py-24"
            >

                <div className={container}>

                    <div className="mb-9 flex flex-wrap items-end justify-between gap-6">

                        <div>

                            <p className={eyebrow}>
                                Continue exploring
                            </p>

                            <h2
                                id="other-collections-title"
                                className="mt-4 font-display text-[clamp(2.5rem,4.8vw,4.5rem)] font-medium leading-tight tracking-[-0.04em]"
                            >
                                Beyond this
                                <span className="italic text-copper-text">
                                    {" "}collection.
                                </span>
                            </h2>

                        </div>

                        <Link
                            href="/treatments"
                            className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-copper-text hover:underline"
                        >
                            <ArrowLeft
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                            All collections

                        </Link>

                    </div>

                    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

                        {otherCategories.map((item) => {

                            const itemMedia =
                                TREATMENT_MEDIA[item.slug];

                            return (
                                <li key={item.slug}>

                                    <Link
                                        href={item.href}
                                        className="group block rounded-[20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper-text"
                                    >

                                        <div className="relative aspect-[3/4] overflow-hidden rounded-[20px] bg-plum">

                                            {itemMedia && (
                                                <Image
                                                    src={itemMedia.src}
                                                    alt=""
                                                    fill
                                                    sizes="(min-width:1024px) 20vw, (min-width:640px) 33vw, 50vw"
                                                    className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.06]"
                                                    style={{
                                                        objectPosition:
                                                            itemMedia.position,
                                                    }}
                                                />
                                            )}

                                            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />

                                            <div className="absolute inset-x-3 bottom-4 text-cream sm:inset-x-5 sm:bottom-5">

                                                <p className="font-display text-lg leading-tight sm:text-2xl">
                                                    {item.name}
                                                </p>

                                                <div className="mt-3 flex items-center justify-between gap-2">

                                                    <span className="text-[10px] font-medium text-cream/90">
                                                        {item.serviceCount}
                                                        {" "}treatments
                                                    </span>

                                                    <ArrowUpRight
                                                        aria-hidden="true"
                                                        className="h-4 w-4 shrink-0"
                                                    />

                                                </div>

                                            </div>

                                        </div>

                                    </Link>

                                </li>
                            );
                        })}

                    </ul>

                </div>

            </section>

            {/* 05 — Closing consultation chapter */}

            <section
                aria-labelledby="category-contact-title"
                className="relative overflow-hidden bg-plum py-16 text-cream sm:py-24 lg:py-28"
            >

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-40 -top-48 h-[600px] w-[600px] rounded-full border border-cream/10"
                />

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-32 h-[480px] w-[480px] rounded-full border border-cream/10"
                />

                <div className={`${container} relative grid items-end gap-10 lg:grid-cols-12`}>

                    <div className="lg:col-span-7">

                        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gild">
                            Your next step
                        </p>

                        <h2
                            id="category-contact-title"
                            className="mt-5 font-display text-[clamp(2.8rem,5.5vw,5.3rem)] font-medium leading-[1.04] tracking-[-0.04em]"
                        >
                            Care that starts
                            <span className="block italic text-gild">
                                with you.
                            </span>
                        </h2>

                    </div>

                    <div className="lg:col-span-5">

                        <p className="max-w-lg text-sm leading-[1.85] text-cream/85 sm:text-[15px]">
                            Have questions about {category.name.toLowerCase()}?
                            Speak with our clinic to learn more about
                            available treatments, suitability and the
                            consultation process.
                        </p>

                        <div className="mt-7 flex flex-wrap gap-3">

                            <a
                                href={category.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-plum hover:bg-sand"
                            >
                                <MessageCircle
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                                WhatsApp enquiry

                            </a>

                            <Link
                                href="/contact"
                                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-cream/40 px-6 py-3 text-sm font-semibold hover:bg-cream/10"
                            >
                                Contact us

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}
