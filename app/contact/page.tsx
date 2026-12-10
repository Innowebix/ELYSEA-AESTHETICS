import { createPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Visit from "@/components/visit";
import { PageIntro, PageLinks } from "@/components/inner-page";
import { CLINIC } from "@/lib/clinic";

const title = `Contact Us | ${CLINIC.name}`;
const description = `Find the address, opening hours and contact information for ${CLINIC.name} in ${CLINIC.cityRegion}. Contact our clinic directly for enquiries.`;

export const metadata: Metadata = createPageMetadata({
    title,
    description,
    pathname: "/contact",
    indexable: true,
});

export default function ContactPage() {
    return (
        <div className="relative bg-porcelain">
            <PageIntro
                breadcrumb="Contact Us"
                eyebrow="Connect with Elysèa"
                title="The first step"
                accent="starts here."
                description="Reach out to our clinic for treatment information, consultation enquiries, directions and opening hours."
            />

            <Visit />

            <PageLinks
                eyebrow="Before your visit"
                title="Explore at your own pace."
                description="Learn more about our treatment collection and find answers to commonly asked questions before contacting the clinic."
                primary={{
                    label: "Explore treatments",
                    href: "/treatments",
                }}
                secondary={{
                    label: "Frequently asked questions",
                    href: "/faq",
                }}
            />
        </div>
    );
}
