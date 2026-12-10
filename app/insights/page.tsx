import type { Metadata } from "next";
import InsightsDirectory from "@/components/insights-directory";
import { PageIntro, PageLinks } from "@/components/inner-page";
import { getInsightSummaries } from "@/lib/insights";
import { CLINIC } from "@/lib/clinic";

const title = `Insights | ${CLINIC.name}`;

const description =
    `Explore clinic guides and informational articles from ${CLINIC.name} in Bharuch, Gujarat.`;

export const metadata: Metadata = {
    title,
    description,
    robots: {
        index: false,
        follow: true,
    },
    openGraph: {
        title,
        description,
        type: "website",
        locale: "en_IN",
    },
};

export default function InsightsPage() {
    return (
        <div className="relative bg-porcelain">
            <PageIntro
                breadcrumb="Insights"
                eyebrow="The Elysèa journal"
                title="Knowledge begins"
                accent="with curiosity."
                description="Explore clinic guides and information to help you navigate our services and prepare for your next conversation with us."
            />

            <InsightsDirectory
                articles={getInsightSummaries()}
            />

            <PageLinks
                eyebrow="Beyond the journal"
                title="Discover our treatment collection."
                description="Explore the available services or contact our clinic directly for further information."
                primary={{
                    label: "Explore treatments",
                    href: "/treatments",
                }}
                secondary={{
                    label: "Contact our clinic",
                    href: "/contact",
                }}
            />
        </div>
    );
}
