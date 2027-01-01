import type { MetadataRoute } from "next";
import {
    absoluteUrl,
    SITE_INDEXING_ENABLED,
} from "@/lib/seo";
import { getPublishedInsights } from "@/lib/insights";
import { POLICIES_APPROVED_ON, POLICY_LINKS } from "@/lib/policies";
import { ALL_TREATMENTS, TREATMENT_CATEGORIES } from "@/lib/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
    if (!SITE_INDEXING_ENABLED) return [];

    const guides = new Map(
        getPublishedInsights().map(({ slug, updatedOn }) => [`/insights/${slug}`, updatedOn])
    );

    const paths = [
        "/",
        "/about",
        "/treatments",
        "/our-clinic",
        "/faq",
        "/contact",
        "/insights",
        ...(POLICIES_APPROVED_ON ? POLICY_LINKS.map(({ href }) => href) : []),
        ...guides.keys(),
        ...TREATMENT_CATEGORIES.map((category) => category.href),
        ...ALL_TREATMENTS.map(treatment => treatment.href),
    ];

    return paths.map((pathname) => ({
        url: absoluteUrl(pathname)!,
        // Only guides record a real change date. A guessed one would mislead crawlers.
        ...(guides.get(pathname) ? { lastModified: guides.get(pathname) } : {}),
    }));
}
