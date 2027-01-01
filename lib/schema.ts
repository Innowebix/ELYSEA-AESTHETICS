import type { InsightArticle } from "./insights";
import type { Treatment } from "./treatments";
import { CLINIC_MEDIA } from "./clinic-media";
import { CLINIC, HOURS } from "./clinic";
import { TREATMENT_CATEGORIES } from "./treatments";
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
                alternateName: CLINIC.alternateNames,
                url: absoluteUrl("/"),
                sameAs: CLINIC.profiles,
                description: SITE_DESCRIPTION,
                telephone: CLINIC.phone,
                email: CLINIC.email,
                hasMap: CLINIC.mapsUrl,
                geo: {
                    "@type": "GeoCoordinates",
                    latitude: CLINIC.coordinates.latitude,
                    longitude: CLINIC.coordinates.longitude,
                },
                address: {
                    "@type": "PostalAddress",
                    streetAddress: CLINIC.streetAddress,
                    addressLocality: CLINIC.city,
                    addressRegion: CLINIC.region,
                    postalCode: CLINIC.pinCode,
                    addressCountry: CLINIC.countryCode,
                },
                openingHoursSpecification: HOURS
                    .filter((row) => !row.closed)
                    .map((row) => ({
                        "@type": "OpeningHoursSpecification",
                        dayOfWeek: `https://schema.org/${row.label}`,
                        opens: row.opens,
                        closes: row.closes,
                    })),
                areaServed: { "@type": "City", name: CLINIC.city },
                employee: {
                    "@type": "Person",
                    "@id": `${SITE_URL}/about#doctor`,
                    name: CLINIC.doctor.name,
                    jobTitle: CLINIC.doctor.additionalDesignations,
                    url: absoluteUrl("/about"),
                },
                hasOfferCatalog: {
                    "@type": "OfferCatalog",
                    name: `Treatments at ${SITE_NAME}`,
                    itemListElement: TREATMENT_CATEGORIES.map((category) => ({
                        "@type": "OfferCatalog",
                        name: category.name,
                        url: absoluteUrl(category.href),
                        itemListElement: category.services.map((treatment) => ({
                            "@type": "Offer",
                            itemOffered: {
                                "@type": "Service",
                                "@id": `${absoluteUrl(treatment.href)}#service`,
                                name: treatment.name,
                                url: absoluteUrl(treatment.href),
                            },
                        })),
                    })),
                },
                image: absoluteUrl(
                    CLINIC_MEDIA.receptionWide
                ),
                logo: absoluteUrl(
                    CLINIC_MEDIA.brandEmblem
                ),
            },
            {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: SITE_NAME,
                alternateName: CLINIC.alternateNames,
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
        jobTitle: doctor.additionalDesignations,
        description: `${doctor.name}, ${doctor.qualifications}. ${doctor.experience}.`,
        identifier: {
            "@type": "PropertyValue",
            propertyID: "Professional registration",
            value: doctor.registrationNumber,
        },
        hasCredential: doctor.qualifications.split("·").map(qualification => ({
            "@type": "EducationalOccupationalCredential",
            name: qualification.trim(),
        })),
        url: absoluteUrl("/about"),
        image: absoluteUrl(
            CLINIC_MEDIA.doctorPortrait
        ),
        worksFor: {
            "@id": `${SITE_URL}/#clinic`,
        },
    };
}

export function getTreatmentSchema(treatment: Treatment) {
    if (!SITE_URL) return null;

    return {
        "@context": context,
        "@type": "Service",
        "@id": `${absoluteUrl(treatment.href)}#service`,
        name: treatment.name,
        serviceType: treatment.categoryName,
        url: absoluteUrl(treatment.href),
        areaServed: { "@type": "City", name: CLINIC.city },
        provider: {
            "@type": "MedicalClinic",
            "@id": `${SITE_URL}/#clinic`,
            name: SITE_NAME,
            url: absoluteUrl("/"),
            telephone: CLINIC.phone,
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

export function getGuideSchema(article: InsightArticle, cover?: string) {
    if (!SITE_URL) return null;

    const url = absoluteUrl(`/insights/${article.slug}`);
    return {
        "@context": context,
        "@type": "Article",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        headline: article.title,
        description: article.excerpt,
        inLanguage: "en-IN",
        dateModified: article.updatedOn,
        author: { "@id": `${SITE_URL}/#clinic`, "@type": "MedicalClinic", name: CLINIC.name },
        image: absoluteUrl(cover ?? CLINIC_MEDIA.receptionWide),
        publisher: {
            "@type": "MedicalClinic",
            "@id": `${SITE_URL}/#clinic`,
            name: CLINIC.name,
            url: absoluteUrl("/"),
        },
    };
}
