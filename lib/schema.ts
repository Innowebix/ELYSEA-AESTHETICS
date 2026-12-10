import { CLINIC } from "./clinic";
import {
    absoluteUrl,
    SITE_URL,
    SITE_NAME,
    SITE_DESCRIPTION,
} from "./seo";

const context = "https://schema.org";

export function getClinicSchema() {
    if (!SITE_URL) return null;

    return {
        "@context": context,
        "@graph": [
            {
                "@type": "MedicalClinic",
                "@id": `${SITE_URL}/#clinic`,
                name: SITE_NAME,
                url: absoluteUrl("/"),
                description: SITE_DESCRIPTION,
                telephone: CLINIC.phone,
                address: CLINIC.fullAddress,
                hasMap: CLINIC.mapsDirectionsUrl,
                image: absoluteUrl(
                    "/images/clinic/elysea-reception-wide.jpg"
                ),
                logo: absoluteUrl(
                    "/images/brand/elysea-emblem.png"
                ),
            },
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: SITE_NAME,
                url: absoluteUrl("/"),
                inLanguage: "en-IN",
                publisher: {
                    "@id": `${SITE_URL}/#clinic`,
                },
            },
        ],
    };
}

export function getDoctorSchema() {
    if (!SITE_URL) return null;

    const doctor = CLINIC.doctor;

    return {
        "@context": context,
        "@type": "Person",
        "@id": `${SITE_URL}/about#doctor`,
        name: doctor.name,
        jobTitle: doctor.designation,
        url: absoluteUrl("/about"),
        image: absoluteUrl(
            "/images/doctor/dr-vrujal-mistry.jpg"
        ),
        worksFor: {
            "@id": `${SITE_URL}/#clinic`,
        },
    };
}

interface Breadcrumb {
    name: string;
    pathname: string;
}

export function getBreadcrumbSchema(
    breadcrumbs: readonly Breadcrumb[]
) {
    if (!SITE_URL) return null;

    return {
        "@context": context,
        "@type": "BreadcrumbList",
        itemListElement: breadcrumbs.map((item, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: item.name,
            item: absoluteUrl(item.pathname),
        })),
    };
}
