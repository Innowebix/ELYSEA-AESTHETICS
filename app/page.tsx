import { CLINIC } from "@/lib/clinic";
import TreatmentCinema from "@/components/treatment-cinema";
import JsonLd from "@/components/json-ld";
import { getClinicSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { createPageMetadata, SITE_NAME, SITE_DESCRIPTION } from "@/lib/seo";
import Hero from "@/components/hero";
import HeroStory from "@/components/hero-story";
import {
    HomeDoctor,
    HomeClinic,
    HomeFaq,
    HomeContact,
} from "@/components/home-sections";

export const metadata: Metadata = createPageMetadata({
    title: `Skin & Hair Clinic in ${CLINIC.city} | ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    pathname: "/",
});

export default function Page() {
    return (
        <>
            <JsonLd data={getClinicSchema()} />
            <HeroStory
                hero={<Hero />}
                doctor={<HomeDoctor />}
            />
            <TreatmentCinema />
            <HomeClinic />
            <HomeFaq />
            <HomeContact />
        </>
    );
}
