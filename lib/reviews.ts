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
    {
        name: "Dr.Shachi Vyas",
        stars: 5,
        text: "Thank you so much for the lovely Hydrafacial! My skin felt so fresh, soft and rejuvenated afterwards.\nI really appreciate the care and attention given throughout the treatment. Definitely an experience I’d love to repeat! ✨",
        copiedOn: "2027-01-01",
    },
    {
        name: "Twinkal Maheshwari",
        stars: 5,
        text: "Had a wonderful experience at Elysea Aesthetic Clinic. The doctor is highly professional, knowledgeable, and takes the time to understand your concerns and explain the treatment properly. I felt very comfortable and satisfied with the treatment and results. Highly recommended!",
        copiedOn: "2027-01-01",
    },
    {
        name: "Prachi Joshi",
        stars: 4,
        text: "Absolutely loved the experience! The treatment was relaxing, the service was lovely, and the results were amazing. Thank you for the wonderful care!",
        copiedOn: "2027-01-01",
    },
    {
        name: "Gohil Dimpal",
        stars: 5,
        text: "My husband was suffering from dandruff so we visited Elysea skin hair laser clinic we gota really good response from the treatment his dandruff has reduced a lot and We are very happy with the results.",
        copiedOn: "2027-01-01",
    },
];
