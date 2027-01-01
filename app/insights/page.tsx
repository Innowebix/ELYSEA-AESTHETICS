import EnquiryBand from "@/components/enquiry-band";
import type { Metadata } from "next";
import Link from "next/link";


import InsightsDirectory from "@/components/insights-directory";
import { getInsightSummaries } from "@/lib/insights";
import { createPageMetadata } from "@/lib/seo";
import JsonLd from "@/components/json-ld";
import { getBreadcrumbSchema } from "@/lib/schema";
import { CLINIC } from "@/lib/clinic";

import styles from "./journal.module.css";

export const metadata: Metadata = createPageMetadata({
    title: `Skin & Hair Consultation Guides in Bharuch | ${CLINIC.name}`,
    description:
        `Explore clinic guides and informational articles from ${CLINIC.name} in ${CLINIC.cityRegion}.`,
    pathname: "/insights",
});

export default function InsightsPage() {
    return (
        <div className="bg-porcelain text-plum">
            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", pathname: "/" },
                    { name: "Insights", pathname: "/insights" },
                ])}
            />

            {/* Editorial masthead */}

            <header className={styles.masthead}>

                <div className={styles.container}>

                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-3 text-xs text-plum/75"
                    >
                        <Link href="/" className="hover:text-wine">
                            Home
                        </Link>

                        <span aria-hidden="true">/</span>

                        <span aria-current="page">Insights</span>
                    </nav>

                    <div className={styles.mastheadContent}>

                        <h1 className={styles.mastheadTitle}>
                            Patient guides
                        </h1>

                        <p className="mt-2 max-w-lg text-[17px]
                            leading-[1.85] text-plum/80 sm:text-[15px]">

                            Compare clinics, prepare questions about fees and follow-up,
                            and plan your trip to Zadeshwar, Bharuch.

                        </p>

                    </div>

                </div>

            </header>

            {/* Published editorial collection */}

            <InsightsDirectory articles={getInsightSummaries()} />

            {/* Closing photographic editorial */}

            <EnquiryBand />

        </div>
    );
}
