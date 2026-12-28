type TreatmentEditorial = {
    title?: string;
    heading?: string;
    questions?: readonly { title: string; description: string }[];
    description: string;
    action: string;
};

export const TREATMENT_EDITORIAL: Readonly<
    Record<string, TreatmentEditorial>
> = {
    "skin-concern": {
        title: "Skin Clinic in Bharuch | Acne, Scars & Pigmentation | Elysèa",
        heading: "Skin treatments",
        description:
            "Visit our skin clinic in Zadeshwar, Bharuch for acne, acne scars, melasma and pigmentation consultations. Explore services and plan your visit.",
        questions: [
            {
                title: "Acne, marks or scars?",
                description: "Tell the doctor whether your priority is new breakouts, changes in colour or changes in skin texture. You can discuss more than one concern at the same visit.",
            },
            {
                title: "What have you tried?",
                description: "Bring the names of products you use and any previous prescriptions. If your pigmentation has changed over time, earlier photographs can help you describe the change.",
            },
            {
                title: "How do the options compare?",
                description: "Ask which options suit your skin, what improvement is realistic and how to compare the full cost, recovery time and follow-up visits.",
            },
        ],
        action: "Explore skin treatments",
    },

    "cosmetic-procedures": {
        description:
            "Discover our collection of aesthetic procedures, from chemical peels and microneedling to skin tightening and other treatment options.",
        action: "Explore cosmetic procedures",
    },

    "medical-facials": {
        description:
            "Discover our range of medical facials and discuss which options may be suitable for your individual skin care needs.",
        action: "Explore medical facials",
    },

    hair: {
        title: "Hair Clinic in Bharuch | Hair Fall & Scalp Care | Elysèa",
        heading: "Hair & scalp care",
        description:
            "Explore hair fall assessment, hair loss and dandruff care at our hair clinic in Zadeshwar, Bharuch. Call or message us to request a consultation.",
        questions: [
            {
                title: "What has changed?",
                description: "Describe when you first noticed shedding, thinning, patches or flaking. If you are unsure which service to choose, ask for a hair and scalp consultation.",
            },
            {
                title: "What should I bring?",
                description: "If available, bring previous reports, a list of hair products and medicines, and photographs that show how your hairline or parting has changed.",
            },
            {
                title: "Do I need a procedure?",
                description: "Ask how the doctor will assess your concern before discussing options such as PRP or GFC. Compare alternatives, costs and follow-up visits before deciding.",
            },
        ],
        action: "Explore hair treatments",
    },

    laser: {
        description:
            "Discover laser treatment options for hair reduction, skin toning, beard shaping and tattoo removal.",
        action: "Explore laser treatments",
    },

    "minor-procedures": {
        description:
            "Explore our minor clinical procedures, including skin tag and wart removal, mole assessment and ear lobe repair.",
        action: "Explore minor procedures",
    },
};
