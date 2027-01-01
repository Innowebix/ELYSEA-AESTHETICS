import EnquiryBand from "@/components/enquiry-band";
import { Flutes } from "@/components/flutes";
import TreatmentRows from "@/components/treatment-rows";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
    ArrowDown,
    ArrowLeft,
    ArrowUpRight,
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

const container =
    "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";


const consultationTopics = [
    {
        title: "Your concerns",
        description:
            "Share your concerns, relevant history and what you would like to understand about the available treatments.",
    },
    {
        title: "Your options",
        description:
            "Discuss treatment suitability, possible risks, alternatives and individual expectations with the clinician.",
    },
    {
        title: "Your next step",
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
                    <Link href="/" className="hover:text-wine">
                        Home
                    </Link>

                    <span aria-hidden="true">/</span>

                    <Link
                        href="/treatments"
                        className="hover:text-wine"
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

                        <h1 className="font-display text-[clamp(2.7rem,6.2vw,5.8rem)] font-medium leading-[1] tracking-[-0.04em]">
                            {editorial?.heading ?? category.name}
                        </h1>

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
                            See all {category.serviceCount} treatments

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
                            <Flutes
                                src={media.src}
                                alt=""
                                sizes="(min-width:1440px) 1312px, 100vw"
                                position={media.position}
                                ribs={12}
                            />
                        )}

                    </div>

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

                            <h2
                                id="category-treatment-title"
                                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                            >
                                Choose a treatment
                            </h2>

                        </div>

                        <p className="max-w-sm text-sm leading-[1.85] text-plum/80 lg:col-span-4 lg:justify-self-end">
                            Open a treatment to read more, or use the message button to
                            ask the clinic about it.
                        </p>

                    </div>

                    <TreatmentRows treatments={category.services} />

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

                            <h2
                                id="consultation-guide-title"
                                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                            >
                                What to bring up at your consultation
                            </h2>

                            <p className="mt-6 max-w-sm text-sm leading-[1.85] text-plum/80">
                                Thinking about these beforehand helps you get more from
                                the appointment.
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

                            {(editorial?.questions ?? consultationTopics).map((topic) => (
                                <article
                                    key={topic.title}
                                    className="border-t border-plum/15 py-7 sm:py-9"
                                >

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

                            <h2
                                id="other-collections-title"
                                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                            >
                                Other areas of care
                            </h2>

                        </div>

                        <Link
                            href="/treatments"
                            className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-wine hover:underline"
                        >
                            <ArrowLeft
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                            All treatments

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
                                        className="group block rounded-[20px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-wine"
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

                                                    <span className="text-[13px] font-medium text-cream/90">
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

            <EnquiryBand topic={category.name} />

        </div>
    );
}
