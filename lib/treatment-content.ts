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
        !hasValidMedicalReview(content.review)
    ) {
        return undefined;
    }

    return content;
}
