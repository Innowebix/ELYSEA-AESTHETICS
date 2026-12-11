import JsonLd from "@/components/json-ld";
import { getClinicSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { createPageMetadata, SITE_NAME, SITE_DESCRIPTION } from "@/lib/seo";
import Hero from "@/components/hero";
import HeroStory from "@/components/hero-story";
import Marquee from "@/components/marquee";
import {
    HomeCategories,
    HomeDoctor,
    HomeFeaturedTreatments,
    HomeClinic,
    HomeFaq,
    HomeContact,
} from "@/components/home-sections";

export const metadata: Metadata = createPageMetadata({
    title: `${SITE_NAME} | Skin, Hair & Laser Care in Bharuch`,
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
            <Marquee />
            <HomeCategories />

            <HomeFeaturedTreatments />
            <HomeClinic />
            <HomeFaq />
            <HomeContact />
        </>
    );
}
