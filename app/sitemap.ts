import type { MetadataRoute } from "next";
import {
    absoluteUrl,
    SITE_INDEXING_ENABLED,
} from "@/lib/seo";
import { TREATMENT_CATEGORIES } from "@/lib/treatments";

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
    ];

    return paths.map((pathname) => ({
        url: absoluteUrl(pathname)!,
    }));
}
