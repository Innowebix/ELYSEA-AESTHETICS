import { CLINIC_MEDIA } from "./clinic-media";
import type { Metadata } from "next";
import { CLINIC } from "./clinic";

function resolveSiteUrl(): string | undefined {
    const raw = process.env.SITE_URL?.trim();

    if (!raw) {
        if (
            process.env.VERCEL_ENV === "production" &&
            process.env.SITE_INDEXING_ENABLED === "true"
        ) {
            throw new Error("Production indexing requires SITE_URL.");
        }
        return undefined;
    }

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

export const SITE_INDEXING_ENABLED =
    process.env.VERCEL_ENV === "production" &&
    process.env.NODE_ENV === "production" &&
    Boolean(SITE_URL) &&
    process.env.SITE_INDEXING_ENABLED === "true";

export const SITE_NAME = CLINIC.name;

export const SITE_DESCRIPTION =
    `Explore skin, cosmetic, facial, hair, laser and minor-procedure services at ${SITE_NAME} in ${CLINIC.cityRegion}.`;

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
