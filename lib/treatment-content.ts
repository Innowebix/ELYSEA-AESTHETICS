import {
    hasValidMedicalReview,
    type MedicalReview,
} from "./insights";

export interface TreatmentFAQ {
    question: string;
    answer: string;
}

export interface TreatmentContent {
    status: "draft" | "reviewed";
    overview: string;
    seoTitle?: string;
    seoDescription?: string;
    references?: readonly { title: string; url: string }[];
    suitability?: readonly string[];
    procedure?: readonly string[];
    considerations?: readonly string[];
    recovery?: readonly string[];
    aftercare?: readonly string[];
    faqs?: readonly TreatmentFAQ[];
    review?: MedicalReview;
}

/**
 * Content is keyed by the stable category-scoped treatment ID.
 *
 * Example key:
 * laser:laser-hair-reduction
 *
 * Add content only after obtaining clinic-approved information.
 */

const TREATMENT_CONTENT: Readonly<
    Partial<Record<string, TreatmentContent>>
> = {};

export function getReviewedTreatmentContent(
    treatmentId: string
): TreatmentContent | undefined {
    const content = TREATMENT_CONTENT[treatmentId];

    if (
        !content ||
        content.status !== "reviewed" ||
        !content.overview.trim() ||
        !content.review ||
        !hasValidMedicalReview(content.review) ||
        content.review.reviewedOn > new Date().toISOString().slice(0, 10)
    ) {
        return undefined;
    }

    return content;
}

// Only publish complete, reviewed entries. An empty registry keeps every
// treatment available for enquiries but excluded from search and the sitemap.
export function getPublishableTreatmentContent(id: string) {
    const content = getReviewedTreatmentContent(id);
    if (!content?.seoTitle?.trim() || !content.seoDescription?.trim()) return undefined;
    if (!content.references?.length ||
        !content.references.every(source =>
            source.title.trim() && URL.canParse(source.url) &&
            new URL(source.url).protocol === "https:"
        )) return undefined;

    const sections = [
        content.suitability,
        content.procedure,
        content.considerations,
        content.aftercare,
    ];
    if (!sections.every(items => items?.some(item => item.trim()))) return undefined;
    if (!content.faqs?.length ||
        !content.faqs.every(item => item.question.trim() && item.answer.trim())) {
        return undefined;
    }
    return content;
}
