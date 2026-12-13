type TreatmentEditorial = {
    description: string;
    action: string;
};

export const TREATMENT_EDITORIAL: Readonly<
    Record<string, TreatmentEditorial>
> = {
    "skin-concern": {
        description:
            "Explore personalised skin care options for acne, pigmentation, signs of ageing and skin rejuvenation at Elysèa.",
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
        description:
            "Explore hair and scalp care, including hair fall assessment, dandruff management and personalised hair treatment options.",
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
