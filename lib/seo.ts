import { CLINIC_MEDIA } from "./clinic-media";
import type { Metadata } from "next";
import { CLINIC } from "./clinic";

const productionOrigin = "https://www.elyseaaesthetics.in";
const isProduction =
    process.env.VERCEL_ENV === "production" &&
    process.env.NODE_ENV === "production";

function resolveSiteUrl(): string | undefined {
    const raw = process.env.SITE_URL?.trim() || (isProduction ? productionOrigin : undefined);
    if (!raw) return undefined;

    const url = new URL(raw);

    if (
        !/^https:\/\/[^/?#\\\s@]+\/?$/i.test(raw) ||
        url.protocol !== "https:" ||
        url.username ||
        url.password ||
        url.pathname !== "/" ||
        url.search ||
        url.hash
    ) {
        throw new Error(
            "SITE_URL must be an HTTPS origin without a path, query or fragment."
        );
    }

    return url.origin;
}

export const SITE_URL = resolveSiteUrl();

// Preview builds stay noindex even when they inherit production settings.
export const SITE_INDEXING_ENABLED =
    isProduction && Boolean(SITE_URL) &&
    (process.env.SITE_INDEXING_ENABLED === "true" ||
        (process.env.SITE_INDEXING_ENABLED === undefined && SITE_URL === productionOrigin));

export const SITE_NAME = CLINIC.name;

export const SITE_DESCRIPTION =
    `Visit ${SITE_NAME} in Zadeshwar, ${CLINIC.cityRegion} for acne, pigmentation and hair fall consultations. Get directions or request an appointment.`;

export const SOCIAL_IMAGE =
    CLINIC_MEDIA.receptionWide;

export function absoluteUrl(
    pathname: string
): string | undefined {
    if (!SITE_URL) return undefined;

    if (!pathname.startsWith("/") || pathname.startsWith("//")) {
        throw new Error(`Invalid internal path: ${pathname}`);
    }

    const url = new URL(pathname, SITE_URL);

    if (url.origin !== SITE_URL) {
        throw new Error(`Invalid internal URL: ${pathname}`);
    }

    return url.href;
}

interface PageMetadataOptions {
    title: string;
    description: string;
    pathname: string;
    indexable?: boolean;
    type?: "website" | "article";
}

export function createPageMetadata({
    title,
    description,
    pathname,
    indexable = true,
    type = "website",
}: PageMetadataOptions): Metadata {
    const canonical = absoluteUrl(pathname);
    const image = absoluteUrl(SOCIAL_IMAGE);
    const index = SITE_INDEXING_ENABLED && indexable;

    return {
        title,
        description,
        alternates: canonical
            ? { canonical }
            : undefined,
        robots: {
            index,
            follow: true,
        },
        openGraph: {
            title,
            description,
            url: canonical,
            siteName: SITE_NAME,
            type,
            locale: "en_IN",
            images: image
                ? [{
                    url: image,
                    alt: `Reception at ${SITE_NAME}`,
                }]
                : undefined,
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: image ? [image] : undefined,
        },
    };
}
