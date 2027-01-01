import PhotoHero from "@/components/photo-hero";
import EnquiryBand from "@/components/enquiry-band";
import type { Metadata } from "next";


import InsightsDirectory from "@/components/insights-directory";
import { getInsightSummaries } from "@/lib/insights";
import { createPageMetadata } from "@/lib/seo";
import JsonLd from "@/components/json-ld";
import { getBreadcrumbSchema } from "@/lib/schema";
import { CLINIC } from "@/lib/clinic";

import { TREATMENT_MEDIA } from "@/lib/treatment-media";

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

            <PhotoHero
                src={TREATMENT_MEDIA["minor-procedures"].src}
                position="33% 40%"
                trail={[{ label: "Home", href: "/" }, { label: "Insights" }]}
                title="Patient guides"
            >
                <p>
                    Compare clinics, prepare questions about fees and follow-up,
                    and plan your trip to Zadeshwar, Bharuch.
                </p>
            </PhotoHero>

            {/* Published editorial collection */}

            <InsightsDirectory articles={getInsightSummaries()} />

            {/* Closing photographic editorial */}

            <EnquiryBand />

        </div>
    );
}
