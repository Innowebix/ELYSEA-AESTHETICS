import {
    CLINIC,
    SERVICE_CATEGORIES,
    createWhatsAppUrl,
    type ClinicServiceCategory,
} from "./clinic";

/**
 * Dynamic treatment data architecture.
 * Clinic information remains centralized in clinic.ts.
 */

export interface Treatment {
    id: string;
    name: string;
    slug: string;
    categoryName: string;
    categorySlug: string;
    href: string;
    whatsappUrl: string;
}

export interface TreatmentCategory
    extends Omit<ClinicServiceCategory, "services"> {
    slug: string;
    href: string;
    serviceCount: number;
    services: readonly Treatment[];
    whatsappUrl: string;
}

export interface TreatmentRouteParams {
    category: string;
    service: string;
}

/**
 * Generate lowercase, URL-safe slugs.
 */
export function createSlug(value: string): string {
    return value
        .normalize("NFKD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

/**
 * Explicit category slugs preserve the planned URL structure.
 */
const CATEGORY_SLUGS: Readonly<Record<string, string>> = {
    "Skin Concern": "skin-concern",
    "Cosmetic Procedure": "cosmetic-procedures",
    "Medical Facials": "medical-facials",
    "Hair": "hair",
    "Laser": "laser",
    "Minor Procedures": "minor-procedures",
};

/**
 * Build treatment categories from verified clinic data.
 */
export const TREATMENT_CATEGORIES: readonly TreatmentCategory[] =
    SERVICE_CATEGORIES.map((category) => {
        const categorySlug =
            CATEGORY_SLUGS[category.name] ??
            createSlug(category.name);

        const categoryHref = `/treatments/${categorySlug}`;

        const services: Treatment[] = category.services.map(
            (name) => {
                const slug = createSlug(name);

                return {
                    id: `${categorySlug}:${slug}`,
                    name,
                    slug,
                    categoryName: category.name,
                    categorySlug,
                    href: `${categoryHref}/${slug}`,
                    whatsappUrl: createWhatsAppUrl(
                        `Hello ${CLINIC.name}, I would like to enquire about ${name} under ${category.name}.`
                    ),
                };
            }
        );

        return {
            ...category,
            slug: categorySlug,
            href: categoryHref,
            serviceCount: services.length,
            services,
            whatsappUrl: createWhatsAppUrl(
                `Hello ${CLINIC.name}, I would like to enquire about ${category.name} services.`
            ),
        };
    });

/**
 * Flat treatment catalogue for search and filtering.
 */
export const ALL_TREATMENTS: readonly Treatment[] =
    TREATMENT_CATEGORIES.flatMap(
        (category) => category.services
    );

export const TREATMENT_STATS = {
    categoryCount: TREATMENT_CATEGORIES.length,
    serviceCount: ALL_TREATMENTS.length,
} as const;

/**
 * Find a category by its URL slug.
 */
export function getTreatmentCategory(
    slug: string
): TreatmentCategory | undefined {
    return TREATMENT_CATEGORIES.find(
        (category) => category.slug === slug
    );
}

/**
 * Find an individual treatment within its category.
 */
export function getTreatment(
    categorySlug: string,
    treatmentSlug: string
): Treatment | undefined {
    return getTreatmentCategory(categorySlug)?.services.find(
        (treatment) => treatment.slug === treatmentSlug
    );
}

/**
 * Generate parameters for dynamic category pages.
 */
export function getCategoryRouteParams(): {
    category: string;
}[] {
    return TREATMENT_CATEGORIES.map((category) => ({
        category: category.slug,
    }));
}

/**
 * Generate parameters for dynamic treatment pages.
 */
export function getTreatmentRouteParams(): TreatmentRouteParams[] {
    return ALL_TREATMENTS.map((treatment) => ({
        category: treatment.categorySlug,
        service: treatment.slug,
    }));
}

/**
 * Other services in the same category.
 * This is navigation assistance, not a clinical recommendation.
 */
export function getRelatedTreatments(
    categorySlug: string,
    treatmentSlug: string,
    limit = 3
): readonly Treatment[] {
    const category = getTreatmentCategory(categorySlug);

    if (!category) return [];

    return category.services
        .filter((treatment) => treatment.slug !== treatmentSlug)
        .slice(0, Math.max(0, limit));
}

/**
 * Search the treatment catalogue by name or category.
 */
export function searchTreatments(
    query: string,
    categorySlug?: string
): readonly Treatment[] {
    const normalizedQuery = createSlug(query);

    return ALL_TREATMENTS.filter((treatment) => {
        const matchesCategory =
            !categorySlug ||
            treatment.categorySlug === categorySlug;

        const searchableText = createSlug(
            `${treatment.name} ${treatment.categoryName}`
        );

        const matchesQuery =
            !normalizedQuery ||
            normalizedQuery
                .split("-")
                .every((word) => searchableText.includes(word));

        return matchesCategory && matchesQuery;
    });
}

/**
 * Detect invalid slugs and duplicate routes.
 */
export function validateTreatmentCatalogue(): void {
    const categorySlugs = new Set<string>();
    const treatmentIds = new Set<string>();
    const routes = new Set<string>();

    for (const category of TREATMENT_CATEGORIES) {
        if (!category.slug || categorySlugs.has(category.slug)) {
            throw new Error(
                `Invalid or duplicate category: ${category.name}`
            );
        }

        categorySlugs.add(category.slug);
        routes.add(category.href);

        if (category.services.length === 0) {
            throw new Error(
                `Empty category: ${category.name}`
            );
        }

        for (const treatment of category.services) {
            if (
                !treatment.slug ||
                treatmentIds.has(treatment.id) ||
                routes.has(treatment.href)
            ) {
                throw new Error(
                    `Invalid or duplicate treatment: ${treatment.name}`
                );
            }

            treatmentIds.add(treatment.id);
            routes.add(treatment.href);
        }
    }
}

validateTreatmentCatalogue();
