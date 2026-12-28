import type { MetadataRoute } from "next";
import {
    absoluteUrl,
    SITE_INDEXING_ENABLED,
} from "@/lib/seo";
import { getInsightRouteParams } from "@/lib/insights";
import { ALL_TREATMENTS, TREATMENT_CATEGORIES } from "@/lib/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
    if (!SITE_INDEXING_ENABLED) return [];

    const paths = [
        "/",
        "/about",
        "/treatments",
        "/our-clinic",
        "/faq",
        "/contact",
        "/insights",
        ...getInsightRouteParams().map(({ slug }) => `/insights/${slug}`),
        ...TREATMENT_CATEGORIES.map((category) => category.href),
        ...ALL_TREATMENTS.map(treatment => treatment.href),
    ];

    return paths.map((pathname) => ({
        url: absoluteUrl(pathname)!,
    }));
}
