import type { Metadata } from "next";
import Story from "@/components/story";
import { PageIntro, PageLinks } from "@/components/inner-page";
import { CLINIC } from "@/lib/clinic";

const title = `About Us | ${CLINIC.name}`;
const description = `Meet the doctor and discover the approach to skin, hair and aesthetic care at ${CLINIC.name} in Bharuch, Gujarat.`;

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

export default function AboutPage() {
    return (
        <div className="relative bg-porcelain">
            <PageIntro
                breadcrumb="About Us"
                eyebrow="The people behind Elysèa"
                title="Care begins with"
                accent="understanding."
                description="Get to know our clinic, our doctor and our approach to skin, hair and aesthetic care."
            />

            <Story />

            <PageLinks
                eyebrow="Your next step"
                title="Discover care at Elysèa."
                description="Explore our treatment collection or connect with our clinic to discuss your concerns and available services."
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
