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
 * Everyday words people type, mapped to the words used in the catalogue.
 * These only help people find a listing; they are not clinical advice.
 */
const SEARCH_ALIASES: Readonly<Record<string, string>> = {
    hairfall: "hair fall",
    hairloss: "hair loss",
    thinning: "hair loss",
    bald: "alopecia",
    balding: "alopecia",
    baldness: "alopecia",
    flakes: "dandruff",
    pimple: "acne",
    zit: "acne",
    breakout: "acne",
    wrinkles: "wrinkle",
    aging: "ageing",
    antiaging: "ageing",
    antiageing: "ageing",
    dark: "pigmentation",
    spot: "pigmentation",
    blemish: "pigmentation",
    removal: "removal reduction excision",
    remove: "removal reduction excision",
    waxing: "hair reduction",
    hydrafacial: "hydra facial",
    earlobe: "ear lobe",
    toenail: "nail",
    ingrown: "nail",
};

/** Words that say nothing about which treatment is meant. */
const SEARCH_NOISE = new Set([
    "a", "and", "for", "in", "my", "of", "on", "the", "to", "treatment",
    "bharuch", "clinic",
]);

const singular = (word: string) =>
    word.length > 3 && word.endsWith("s") && !word.endsWith("ss")
        ? word.slice(0, -1)
        : word;

/** True when one letter is missing, added or different. */
function isNearMatch(a: string, b: string): boolean {
    if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;

    let start = 0;
    while (start < a.length && a[start] === b[start]) start += 1;

    const restA = a.slice(start);
    const restB = b.slice(start);

    return (
        restA.slice(1) === restB.slice(1) ||
        restA.slice(1) === restB ||
        restA === restB.slice(1)
    );
}

/**
 * Search the treatment catalogue by name, category or everyday wording.
 * Exact wording wins; near spellings are used only when nothing matches.
 */
export function searchTreatments(
    query: string,
    categorySlug?: string
): readonly Treatment[] {
    const candidates = ALL_TREATMENTS.filter(
        (treatment) =>
            !categorySlug || treatment.categorySlug === categorySlug
    );

    const allWords = createSlug(query).split("-").filter(Boolean).map(singular);
    const meaningful = allWords.filter((word) => !SEARCH_NOISE.has(word));
    const words = meaningful.length > 0 ? meaningful : allWords;

    if (words.length === 0) return candidates;

    const find = (matches: (text: string, word: string) => boolean) =>
        candidates.filter((treatment) => {
            const text = createSlug(
                `${treatment.name} ${treatment.categoryName}`
            );

            return words.every((word) => matches(text, word));
        });

    const exact = find((text, word) => text.includes(word));
    if (exact.length > 0) return exact;

    const everyday = find((text, word) => {
        if (text.includes(word)) return true;
        const alias = SEARCH_ALIASES[word];
        if (!alias) return false;
        // "removal" is listed under several names; other aliases are phrases.
        return word.startsWith("remov")
            ? alias.split(" ").some((option) => text.includes(option))
            : alias.split(" ").every((option) => text.includes(option));
    });
    if (everyday.length > 0) return everyday;

    return find(
        (text, word) =>
            text.includes(word) ||
            text.split("-").some((part) => isNearMatch(word, singular(part)))
    );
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
