import type { MetadataRoute } from "next";
import {
    absoluteUrl,
    SITE_INDEXING_ENABLED,
} from "@/lib/seo";
import { ALL_TREATMENTS, TREATMENT_CATEGORIES } from "@/lib/treatments";
import { getPublishableTreatmentContent } from "@/lib/treatment-content";

export default function sitemap(): MetadataRoute.Sitemap {
    if (!SITE_INDEXING_ENABLED) return [];

    const paths = [
        "/",
        "/about",
        "/treatments",
        "/our-clinic",
        "/faq",
        "/contact",
        ...TREATMENT_CATEGORIES.map((category) => category.href),
        ...ALL_TREATMENTS
            .filter(treatment => getPublishableTreatmentContent(treatment.id))
            .map(treatment => treatment.href),
    ];

    return paths.map((pathname) => ({
        url: absoluteUrl(pathname)!,
    }));
}
