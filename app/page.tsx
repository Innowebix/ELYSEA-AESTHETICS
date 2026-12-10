import Hero from "@/components/hero";
import Marquee from "@/components/marquee";
import Story from "@/components/story";
import ServiceNavigation from "@/components/service-navigation";
import Treatments from "@/components/treatments";
import Ritual from "@/components/ritual";
import Results from "@/components/results";
import Faq from "@/components/faq";
import Visit from "@/components/visit";

export default function Page() {
    return (
        <>
            <Hero />
            <Marquee />
            <Story />
            <ServiceNavigation />
            <Treatments />
            {/* <Ritual /> */}
            <Results />
            <Faq />
            <Visit />
        </>
    );
}
