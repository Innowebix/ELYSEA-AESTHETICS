import EnquiryBand from "@/components/enquiry-band";
import { Flutes } from "@/components/flutes";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowDown,
    ArrowUpRight,
} from "lucide-react";

import TreatmentDirectory from "@/components/treatment-directory";
import { createPageMetadata } from "@/lib/seo";
import { CLINIC } from "@/lib/clinic";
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


export default function TreatmentsPage() {
    return (
        <div className="relative bg-porcelain text-plum">

            {/* 01 — Editorial hero */}
            <header className={styles.heroShell}>
                <div className={styles.heroStage}>

                    {/* Cinematic photographic canvas */}
                    <div className={styles.heroMedia}>
                        <Flutes
                            src={
                                TREATMENT_MEDIA["medical-facials"]?.src ??
                                CLINIC_MEDIA.receptionWide
                            }
                            alt=""
                            sizes="(min-width: 1024px) 75vw, 100vw"
                            position={TREATMENT_MEDIA["medical-facials"]?.position ??
                                    "center"}
                        />
                    </div>

                    {/* Cinematic lighting */}
                    <div
                        aria-hidden="true"
                        className={styles.heroLighting}
                    />

                    <div className={styles.heroInner}>

                        <div className={styles.heroContent}>

                            <h1 className={styles.heroTitle}>
                                Skin, hair and laser treatments
                            </h1>

                            <p className={styles.heroDescription}>
                                {TREATMENT_STATS.serviceCount} treatments in {TREATMENT_STATS.categoryCount} areas. Browse by area, or search for the concern you have in mind.
                            </p>

                            <div className={styles.heroActions}>
                                <a
                                    href="#treatment-collection"
                                    className={styles.primaryAction}
                                >
                                    Browse by area
                                    <ArrowDown
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                    />
                                </a>

                                <a
                                    href="#treatment-directory"
                                    className={styles.secondaryAction}
                                >
                                    Search treatments
                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                    />
                                </a>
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

                            <h2
                                id="collection-title"
                                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                            >
                                Six areas of care
                            </h2>
                        </div>

                        <p className="max-w-md text-[15px] leading-[1.85] text-plum/80 lg:col-span-5 lg:justify-self-end">
                            Each area lists the treatments the clinic offers and
                            what to ask about them at your consultation.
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
                                        className="group block rounded-[24px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-wine"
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
                                            <div className="flex items-baseline justify-between gap-4">

                                            <h3 className="font-display text-3xl font-medium tracking-[-0.025em] transition-colors group-hover:text-wine sm:text-4xl">
                                                {category.name}
                                            </h3>

                                                <span className="shrink-0 text-sm text-plum/75">
                                                    {category.serviceCount} treatments
                                                </span>
                                            </div>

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
            <EnquiryBand />
        </div>
    );
}
