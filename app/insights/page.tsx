import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import {
    ArrowDown,
    ArrowUpRight,
} from "lucide-react";

import InsightsDirectory from "@/components/insights-directory";
import { getInsightSummaries } from "@/lib/insights";
import { createPageMetadata } from "@/lib/seo";
import { CLINIC } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";

import styles from "./journal.module.css";

export const metadata: Metadata = createPageMetadata({
    title: `Insights | ${CLINIC.name}`,
    description:
        `Explore clinic guides and informational articles from ${CLINIC.name} in ${CLINIC.cityRegion}.`,
    pathname: "/insights",
    indexable: false,
});

export default function InsightsPage() {
    return (
        <div className="bg-porcelain text-plum">

            {/* Editorial masthead */}

            <header className={styles.masthead}>

                <div className={styles.container}>

                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-3 text-xs text-plum/75"
                    >
                        <Link href="/" className="hover:text-copper-text">
                            Home
                        </Link>

                        <span aria-hidden="true">/</span>

                        <span aria-current="page">Insights</span>
                    </nav>

                    <div className={styles.mastheadTop}>

                        <span>ELYSÈA AESTHETICS</span>

                        <span>KNOWLEDGE &amp; DISCOVERY</span>

                    </div>

                    <div className={styles.mastheadContent}>

                        <Image
                            src={CLINIC_MEDIA.brandEmblem}
                            alt=""
                            width={56}
                            height={56}
                            className="mx-auto h-14 w-14 object-contain"
                        />

                        <p className={`${styles.eyebrow} mt-7`}>
                            The editorial collection
                        </p>

                        <h1 className={styles.mastheadTitle}>

                            <span className={styles.titleMask}>
                                <span>The Elysèa</span>
                            </span>

                            <span className={styles.titleMask}>
                                <span className="italic text-copper-text">
                                    Journal.
                                </span>
                            </span>

                        </h1>

                        <p className={styles.mastheadSubtitle}>
                            A little curiosity.
                            A deeper understanding.
                        </p>

                        <p className="mx-auto mt-5 max-w-lg text-sm
                            leading-[1.85] text-plum/80 sm:text-[15px]">

                            Discover clinic guides and information
                            to help you explore our services and
                            prepare for a conversation with Elysèa.

                        </p>

                        <a
                            href="#journal"
                            className="mt-8 inline-flex min-h-11
                                items-center gap-3 text-sm
                                font-semibold text-copper-text"
                        >
                            Discover the journal

                            <ArrowDown
                                aria-hidden="true"
                                className="h-4 w-4"
                            />
                        </a>

                    </div>

                    <div className={styles.mastheadBottom}>

                        <span>THE ELYSÈA JOURNAL</span>

                        <span>{CLINIC.cityRegion}</span>

                    </div>

                </div>

            </header>

            {/* Published editorial collection */}

            <InsightsDirectory articles={getInsightSummaries()} />

            {/* Closing photographic editorial */}

            <section className={styles.closing}>

                <div className={styles.closingImage}>

                    <Image
                        src={CLINIC_MEDIA.receptionWide}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 60vw, 100vw"
                        className="object-cover"
                    />

                </div>

                <div
                    aria-hidden="true"
                    className={styles.closingLighting}
                />

                <div className={`${styles.container} relative`}>

                    <div className="max-w-2xl">

                        <p className="text-[11px] font-semibold
                            uppercase tracking-[0.22em] text-gild">
                            Beyond the journal
                        </p>

                        <h2 className="mt-6 font-display
                            text-[clamp(3rem,6vw,6rem)]
                            font-medium leading-[1.05]
                            tracking-[-0.045em]">

                            There is more

                            <span className="block italic text-gild">
                                to discover.
                            </span>

                        </h2>

                        <p className="mt-6 max-w-md text-sm
                            leading-[1.85] text-cream/90 sm:text-[15px]">

                            Explore our treatment collection
                            or connect with the clinic for
                            further information.

                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">

                            <Link
                                href="/treatments"
                                className="inline-flex min-h-12 items-center
                                    gap-4 rounded-full bg-cream px-6
                                    py-3 text-sm font-semibold text-plum
                                    hover:bg-sand"
                            >
                                Explore treatments
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />
                            </Link>

                            <Link
                                href="/contact"
                                className="inline-flex min-h-12 items-center
                                    gap-3 rounded-full border border-cream/40
                                    px-6 py-3 text-sm font-semibold
                                    hover:bg-cream/10"
                            >
                                Contact our clinic
                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}
