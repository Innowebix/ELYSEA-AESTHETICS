import { createPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Results from "@/components/results";
import { PageIntro, PageLinks } from "@/components/inner-page";
import { CLINIC } from "@/lib/clinic";

const title = `Our Clinic | ${CLINIC.name}`;
const description = `Explore photographs of ${CLINIC.name} and find out how to visit our clinic in ${CLINIC.cityRegion}.`;

export const metadata: Metadata = createPageMetadata({
    title,
    description,
    pathname: "/our-clinic",
    indexable: true,
});

export default function OurClinicPage() {
    return (
        <div className="relative bg-porcelain">
            <PageIntro
                breadcrumb="Our Clinic"
                eyebrow="Inside Elysèa"
                title="A closer look."
                accent="A warmer welcome."
                description="Discover the spaces of our aesthetic clinic in Bharuch through photographs of our actual clinic."
            />

            <Results />

            <PageLinks
                eyebrow="Come and meet us"
                title="We look forward to welcoming you."
                description="Find our clinic location, opening hours and contact details before planning your visit."
                primary={{
                    label: "Find our clinic",
                    href: "/contact",
                }}
                secondary={{
                    label: "Meet our doctor",
                    href: "/about",
                }}
            />
        </div>
    );
}
