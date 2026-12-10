export interface MedicalReview {
    reviewer: string;
    reviewedOn: string;
}

export interface InsightSection {
    heading: string;
    paragraphs: readonly string[];
}

export interface InsightArticle {
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    kind: "clinic-guide" | "medical";
    status: "draft" | "published";
    sections: readonly InsightSection[];
    review?: MedicalReview;
    links?: readonly {
        label: string;
        href: string;
    }[];
}

export type InsightSummary = Pick<
    InsightArticle,
    "slug" | "title" | "excerpt" | "category" | "kind"
>;

const ARTICLES: readonly InsightArticle[] = [
    {
        slug: "exploring-the-elysea-treatment-collection",
        title: "Exploring the Elysèa treatment collection",
        excerpt:
            "Discover how to browse our treatment categories, find individual services and contact our clinic for further information.",
        category: "Clinic Guides",
        kind: "clinic-guide",
        status: "published",
        sections: [
            {
                heading: "Explore our treatment categories",
                paragraphs: [
                    "The Elysèa website organizes available services into skin concerns, cosmetic procedures, medical facials, hair, laser and minor procedures.",
                    "You can explore each category separately or browse the complete treatment directory.",
                ],
            },
            {
                heading: "Find information about a service",
                paragraphs: [
                    "Use the treatment directory to search for a service by name or filter the collection by category.",
                    "Individual treatment pages provide direct links to enquire about the corresponding service.",
                ],
            },
            {
                heading: "Connect with our clinic",
                paragraphs: [
                    "Contact our clinic directly for information about treatment suitability, availability, costs and consultation enquiries.",
                    "Our contact page provides telephone, WhatsApp, location and clinic opening information.",
                ],
            },
        ],
        links: [
            {
                label: "Explore treatments",
                href: "/treatments",
            },
            {
                label: "Frequently asked questions",
                href: "/faq",
            },
            {
                label: "Contact our clinic",
                href: "/contact",
            },
        ],
    },
    {
        slug: "understanding-skin-care-options",
        title: "Understanding skin care options",
        excerpt: "Draft article awaiting clinical content and review.",
        category: "Skin Care",
        kind: "medical",
        status: "draft",
        sections: [],
    },
];

export function hasValidMedicalReview(
    review?: MedicalReview
): boolean {
    if (!review?.reviewer.trim()) return false;

    if (!/^\d{4}-\d{2}-\d{2}$/.test(review.reviewedOn)) {
        return false;
    }

    const date = new Date(`${review.reviewedOn}T00:00:00Z`);

    return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === review.reviewedOn
    );
}

export function isPublishableInsight(
    article: InsightArticle
): boolean {
    if (article.status !== "published") return false;

    if (
        !article.title.trim() ||
        !article.excerpt.trim() ||
        article.sections.length === 0
    ) {
        return false;
    }

    if (
        article.sections.some(
            (section) =>
                !section.heading.trim() ||
                section.paragraphs.length === 0 ||
                section.paragraphs.some((text) => !text.trim())
        )
    ) {
        return false;
    }

    if (
        article.kind === "medical" &&
        !hasValidMedicalReview(article.review)
    ) {
        return false;
    }

    return true;
}

function validateInsights(): void {
    const slugs = new Set<string>();

    for (const article of ARTICLES) {
        if (
            !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug) ||
            slugs.has(article.slug)
        ) {
            throw new Error(`Invalid article slug: ${article.slug}`);
        }

        slugs.add(article.slug);

        if (
            article.status === "published" &&
            !isPublishableInsight(article)
        ) {
            throw new Error(
                `Article does not meet publication requirements: ${article.slug}`
            );
        }
    }
}

validateInsights();

export function getPublishedInsights(): readonly InsightArticle[] {
    return ARTICLES.filter(isPublishableInsight);
}

export function getInsightSummaries(): InsightSummary[] {
    return getPublishedInsights().map(
        ({ slug, title, excerpt, category, kind }) => ({
            slug,
            title,
            excerpt,
            category,
            kind,
        })
    );
}

export function getInsight(
    slug: string
): InsightArticle | undefined {
    return getPublishedInsights().find(
        (article) => article.slug === slug
    );
}

export function getInsightRouteParams(): { slug: string }[] {
    return getPublishedInsights().map((article) => ({
        slug: article.slug,
    }));
}

export function getRelatedInsights(
    slug: string,
    limit = 3
): readonly InsightArticle[] {
    const current = getInsight(slug);

    if (!current) return [];

    return getPublishedInsights()
        .filter(
            (article) =>
                article.slug !== slug &&
                article.category === current.category
        )
        .slice(0, Math.max(0, limit));
}
