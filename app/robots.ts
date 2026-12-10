import type { MetadataRoute } from "next";
import {
    absoluteUrl,
    SITE_INDEXING_ENABLED,
} from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: "*",
            allow: "/",
        },
        sitemap: SITE_INDEXING_ENABLED
            ? absoluteUrl("/sitemap.xml")
            : undefined,
    };
}
