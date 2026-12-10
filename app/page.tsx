import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import {
    HomeCategories,
    HomeDoctor,
    HomeFeaturedTreatments,
    HomeClinic,
    HomeFaq,
    HomeContact,
} from "@/components/home-sections";

export default function Page() {
    return (
        <>
            <Hero />
            <Marquee />
            <HomeCategories />
            <HomeDoctor />
            <HomeFeaturedTreatments />
            <HomeClinic />
            <HomeFaq />
            <HomeContact />
        </>
    );
}
