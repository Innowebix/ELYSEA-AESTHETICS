import { TRAVEL_CITIES } from "./travel";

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
    /** Date the guide went live or last changed in substance (YYYY-MM-DD). */
    updatedOn?: string;
    sections: readonly InsightSection[];
    cover?: "skin-concern" | "hair" | "reception";
    review?: MedicalReview;
    links?: readonly {
        label: string;
        href: string;
    }[];
}

export type InsightSummary = Pick<
    InsightArticle,
    "slug" | "title" | "excerpt" | "category" | "kind" | "cover"
>;

const ARTICLES: readonly InsightArticle[] = [
    {
        slug: "choosing-a-skin-clinic-bharuch",
        title: "Choosing a skin clinic in Bharuch",
        excerpt: "Compare clinics for acne, scarring or pigmentation with questions about the clinician, consultation fees, photographs and follow-up.",
        cover: "skin-concern",
        category: "Clinic Guides",
        kind: "clinic-guide",
        status: "published",
        updatedOn: "2027-01-01",
        sections: [
            {
                heading: "Start with the change you want to discuss",
                paragraphs: [
                    "If you are comparing skin clinics in Bharuch, first write down the one question you want answered. For example, \u201cI have fewer breakouts now, but the marks still bother me. What are my options?\u201d That gives the clinic more information than a request for a facial.",
                    "At Elys\u00e8a in Zadeshwar, the skin directory lists acne and acne scars together. Melasma and pigmentation have a separate listing. You can ask about both without deciding on a procedure when you book.",
                ],
            },
            {
                heading: "If you searched for the \u201cbest\u201d skin clinic",
                paragraphs: [
                    "No official body ranks skin clinics in Bharuch. In October 2026, India\u2019s National Medical Commission issued guidelines telling doctors and hospitals not to describe themselves as \u201cbest\u201d, \u201cNo.1\u201d or \u201cleading\u201d unless the claim can be objectively verified.",
                    "Whether a name comes from an advertisement, a search result or an AI assistant, check the same things: who will see you, their registration number, what the visit costs and what recent patients say in more than one place.",
                ],
            },
            {
                heading: "Find out who will see you",
                paragraphs: [
                    "Ask for the name and qualifications of the person doing the consultation. If a procedure is proposed, ask who would perform it and who would answer questions afterwards.",
                    "Our doctor profile lists Dr. Vrujal Mistry\u2019s qualifications and registration number. When comparing two clinics, check that the appointment you are offered is with the clinician you expect.",
                ],
            },
            {
                heading: "Compare the same costs",
                paragraphs: [
                    "A price for one session and a quote for a course are hard to compare. Ask each clinic for the consultation fee, what one session includes, whether follow-up is charged separately and when the plan would be reassessed.",
                    "If you are offered a package, ask for the total price in writing and what happens to unused sessions if you decide to stop.",
                ],
            },
            {
                heading: "Ask how photographs are used",
                paragraphs: [
                    "If you want to show earlier photographs, you can bring them to the visit. Before agreeing to new photographs, ask how they will be stored and whether permission for publicity is separate from permission to document your care.",
                ],
            },
        ],
        links: [
            { label: "Skin treatments in Bharuch", href: "/treatments/skin-concern" },
            { label: "Meet Dr. Vrujal Mistry", href: "/about" },
            { label: "Enquire about a visit", href: "/contact#appointment" },
        ],
    },
    {
        slug: "choosing-a-hair-clinic-bharuch",
        title: "Choosing a hair clinic in Bharuch",
        excerpt: "Compare clinics for hair fall, thinning or dandruff: who examines your scalp, which services they offer and what a package really costs.",
        cover: "hair",
        category: "Clinic Guides",
        kind: "clinic-guide",
        status: "published",
        updatedOn: "2027-01-01",
        sections: [
            {
                heading: "Match the clinic to the service",
                paragraphs: [
                    "\u201cHair clinic\u201d can mean very different places. Some focus on hair transplant surgery, some on hair fall and scalp consultations, and some on hair patches or salon care. Before comparing prices, ask each one which of these it does.",
                    "Elys\u00e8a in Zadeshwar lists hair fall diagnosis, hair loss treatment, dandruff care, alopecia management, hair mesotherapy, microneedling, PRP, GFC and LED light therapy. Hair transplant surgery is not on our treatment list.",
                ],
            },
            {
                heading: "If you searched for the \u201cbest\u201d hair clinic",
                paragraphs: [
                    "No official body ranks hair clinics in Bharuch. In October 2026, India\u2019s National Medical Commission issued guidelines telling doctors and hospitals not to describe themselves as \u201cbest\u201d, \u201cNo.1\u201d or \u201cleading\u201d unless the claim can be objectively verified.",
                    "Use ratings as a starting point, then read what people say about the consultation and follow-up. A clinic that suits someone who wants a transplant may not suit someone who wants to ask about recent hair fall.",
                ],
            },
            {
                heading: "Ask who examines your scalp",
                paragraphs: [
                    "Ask for the name, qualifications and registration number of the person doing the consultation, and whether the same person would carry out or supervise any procedure.",
                    "Elys\u00e8a\u2019s doctor is Dr. Vrujal Mistry. Her qualifications and registration number are on our doctor page so you can check them before you book.",
                ],
            },
            {
                heading: "Look inside the package price",
                paragraphs: [
                    "Hair services are often quoted as a course of visits. Ask how many visits are proposed, what each one includes, when progress would be reviewed and what happens to unused visits if you stop.",
                    "If two clinics quote for PRP or GFC, ask both to write down the number of sessions and what is included, so you are comparing the same thing.",
                ],
            },
            {
                heading: "Count the journey too",
                paragraphs: [
                    "If a plan involves repeat visits, the distance matters as much as the price. Work out the travel time for every visit, not only the first, and ask whether any follow-up can be handled by phone.",
                ],
            },
        ],
        links: [
            { label: "Explore hair and scalp services", href: "/treatments/hair" },
            { label: "Prepare for your first hair consultation", href: "/insights/first-hair-consultation-bharuch" },
            { label: "Meet Dr. Vrujal Mistry", href: "/about" },
        ],
    },
    {
        slug: "first-hair-consultation-bharuch",
        title: "Your first hair consultation in Bharuch",
        excerpt: "What to ask when booking for hair fall, thinning or dandruff, what to bring and how to compare a quoted course of visits.",
        cover: "hair",
        category: "Clinic Guides",
        kind: "clinic-guide",
        status: "published",
        updatedOn: "2026-12-28",
        sections: [
            {
                heading: "Book around your concern",
                paragraphs: [
                    "You can ask for a hair and scalp consultation even if you do not know which service to select. A useful first message is \u201cI\u2019d like to discuss hair fall. What is the consultation fee, who will see me and which appointments are available?\u201d",
                    "The Elys\u00e8a hair directory includes hair fall diagnosis, hair loss treatment, dandruff care and alopecia management. If more than one listing seems relevant, describe the concern in your own words.",
                ],
            },
            {
                heading: "Make a short timeline",
                paragraphs: [
                    "Note when you first noticed a change, which areas you want to discuss and what you have already tried. If you have dated photographs, earlier reports or prescriptions, bring them along. You can keep personal records for the consultation instead of attaching them to a booking message.",
                ],
            },
            {
                heading: "Ask what the appointment covers",
                paragraphs: [
                    "An enquiry about hair loss and a booking for a specific procedure are different requests. If you have seen PRP, GFC or microneedling advertised, ask the clinician what each option would involve, why it might be suggested and what alternatives you could consider.",
                    "Ask what can be decided at the first visit and whether any further assessment would be quoted separately.",
                ],
            },
            {
                heading: "Plan for the full cost of follow-up",
                paragraphs: [
                    "Make a note of the proposed number of visits, the interval between them, the expected review date and the cost of each visit. If you travel to Bharuch, include return travel and time away from work when comparing plans.",
                ],
            },
        ],
        links: [
            { label: "Explore hair and scalp services", href: "/treatments/hair" },
            { label: "Check appointment availability", href: "/contact#appointment" },
            { label: "Plan travel to Bharuch", href: "/contact#travel" },
        ],
    },
    {
        slug: "visiting-bharuch-for-a-consultation",
        title: "Travelling to Bharuch for a consultation",
        excerpt: "Plan a visit to Elys\u00e8a in Zadeshwar from another city, confirm your slot and work out how many return journeys to budget for.",
        cover: "reception",
        category: "Clinic Guides",
        kind: "clinic-guide",
        status: "published",
        updatedOn: "2027-01-01",
        sections: [
            {
                heading: "Check the destination first",
                paragraphs: [
                    "Elys\u00e8a\u2019s clinic is in Zadeshwar, Bharuch, Gujarat. The departure cities on our directions page are starting points for travel to this clinic. Choose the city you are leaving from, then replace the city centre with your exact departure point in Google Maps.",
                ],
            },
            {
                heading: "How long the journey takes",
                paragraphs: [
                    `By road, Google Maps estimates about ${TRAVEL_CITIES.map(({ city, drive }) => `${drive} from ${city}`).join(", ")}. We checked these on 1 January 2027, and traffic can add to them.`,
                    "By train, Bharuch Junction is on the main line between Mumbai and Ahmedabad, which also passes through Surat, Ankleshwar, Vadodara, Anand and Nadiad. Not every train stops at Bharuch, so check the stops before you book, and allow time to reach Zadeshwar from the station.",
                ],
            },
            {
                heading: "If you are planning a day trip",
                paragraphs: [
                    "From Ankleshwar, Surat or Vadodara, check both legs of the journey for your preferred day. Before arranging transport, ask the clinic to confirm the appointment time, how early to arrive and how long to allow for the consultation.",
                    "If your return time is fixed, tell the clinic before accepting a slot. A message requesting a time does not confirm the appointment.",
                ],
            },
            {
                heading: "If you are booking a longer journey",
                paragraphs: [
                    "From Anand, Nadiad, Ahmedabad or Mumbai, check your arrival point as well as the route to the clinic. If you travel by train or bus, allow time for the local journey to Zadeshwar. Ask whether the first visit is for consultation only before making plans for the rest of the day.",
                ],
            },
            {
                heading: "A message you can use",
                paragraphs: [
                    "\u201cI\u2019m travelling from [city] for a skin or hair consultation on [date]. Could you confirm the address, available times, consultation fee and expected visit duration? My return journey is booked for [time].\u201d",
                    "Before leaving the clinic, ask when a follow-up decision will be made and which visits would require you to travel back to Bharuch.",
                ],
            },
        ],
        links: [
            { label: "Choose your starting city", href: "/contact#travel" },
            { label: "Check clinic hours", href: "/contact#visit" },
            { label: "View the clinic gallery", href: "/our-clinic" },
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
        (!article.review || !hasValidMedicalReview(article.review) ||
            article.review.reviewedOn > new Date().toISOString().slice(0, 10))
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
        ({ slug, title, excerpt, category, kind, cover }) => ({
            slug,
            title,
            excerpt,
            category,
            kind,
            cover,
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
