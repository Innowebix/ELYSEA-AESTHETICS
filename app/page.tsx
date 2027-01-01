import { CLINIC } from "@/lib/clinic";
import TreatmentIndex from "@/components/treatment-index";
import JsonLd from "@/components/json-ld";
import { getClinicSchema } from "@/lib/schema";
import type { Metadata } from "next";
import { createPageMetadata, SITE_NAME, SITE_DESCRIPTION } from "@/lib/seo";
import Hero from "@/components/hero";
import DoctorEditorial from "@/components/doctor-editorial";
import EnquiryBand from "@/components/enquiry-band";
import GoogleReviews from "@/components/google-reviews";
import {
    HomeClinic,
    HomeFaq,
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
            <Hero />
            <TreatmentIndex />
            <DoctorEditorial />
            <GoogleReviews />
            <HomeClinic />
            <HomeFaq />
            <EnquiryBand />
        </>
    );
}
