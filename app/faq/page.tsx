import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { CLINIC } from "@/lib/clinic";

import FaqExperience from "./faq-experience";

export const metadata: Metadata = createPageMetadata({
    title: `Frequently Asked Questions | ${CLINIC.name}`,
    description:
        `Find answers to common questions about treatments, consultations, pricing and visiting ${CLINIC.name} in ${CLINIC.cityRegion}.`,
    pathname: "/faq",
    indexable: true,
});

export default function FaqPage() {
    return <FaqExperience />;
}
