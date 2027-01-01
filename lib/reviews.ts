/**
 * Patient reviews copied word for word from the clinic's Google listing.
 * Never write, shorten, correct or translate one. To add a review, paste the
 * full text exactly as it appears on Google. Leave out reviews that describe the
 * doctor with a title the listed qualifications do not show.
 */
export interface GoogleReview {
    name: string;
    stars: 1 | 2 | 3 | 4 | 5;
    text: string;
    /** The day the text was copied from Google. */
    copiedOn: string;
}

export const GOOGLE_REVIEWS: readonly GoogleReview[] = [
    {
        name: "Don Pesu",
        stars: 5,
        text: "\"I am so impressed with the face treatment I received at Elysea Aesthetic Clinic. The team is exceptionally skilled, knowledgeable, and made me feel completely comfortable from start to finish. They carefully evaluated my skin concerns and delivered a smooth, precise treatment with fantastic, visible results. The clinic environment is beautiful and spotless, and the personalized care truly sets them apart. My face feels refreshed and rejuvenated, and I will definitely be returning for my future skincare needs!\"",
        copiedOn: "2027-01-01",
    },
    {
        name: "Meet Patel",
        stars: 5,
        text: "Amazing Experience with consulting and skin care advice to daily routine medicine all very comfortable.",
        copiedOn: "2027-01-01",
    },
];
