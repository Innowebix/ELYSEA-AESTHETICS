import type { Metadata } from "next";
import Faq from "@/components/faq";
import { PageIntro, PageLinks } from "@/components/inner-page";
import { CLINIC } from "@/lib/clinic";

const title = `Frequently Asked Questions | ${CLINIC.name}`;
const description = `Find answers to frequently asked questions about ${CLINIC.name}, treatment enquiries and visiting our clinic in Bharuch.`;

export const metadata: Metadata = {
    title,
    description,
    openGraph: {
        title,
        description,
        type: "website",
        locale: "en_IN",
    },
};

export default function FaqPage() {
    return (
        <div className="relative bg-porcelain">
            <PageIntro
                breadcrumb="FAQs"
                eyebrow="Clarity before care"
                title="Your questions."
                accent="Thoughtful answers."
                description="Find helpful information about our clinic, available treatments and how to get in touch with us."
            />

            <Faq />

            <PageLinks
                eyebrow="Here to help"
                title="Still have a question?"
                description="Every concern is different. Contact our clinic directly for further information about our services and consultations."
                primary={{
                    label: "Contact our clinic",
                    href: "/contact",
                }}
                secondary={{
                    label: "Browse treatments",
                    href: "/treatments",
                }}
            />
        </div>
    );
}
