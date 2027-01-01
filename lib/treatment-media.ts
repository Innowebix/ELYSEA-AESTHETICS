import { CLINIC_MEDIA } from "./clinic-media";

export const TREATMENT_MEDIA: Readonly<
    Record<string, {
        src: string;
        position: string;
    }>
> = {
    "skin-concern": {
        src: "/images/treatments/skin-concern.jpg",
        position: "65% 40%",
    },
    "cosmetic-procedures": {
        src: "/images/treatments/cosmetic-procedures.jpg",
        position: "88% 42%",
    },
    "medical-facials": {
        src: "/images/treatments/medical-facials.jpg",
        position: "63% 45%",
    },
    hair: {
        src: "/images/treatments/hair.jpg",
        position: "46% 40%",
    },
    laser: {
        src: "/images/treatments/laser.jpg",
        position: "40% 55%",
    },
    "minor-procedures": {
        src: "/images/treatments/minor-procedures.jpg",
        position: "33% 40%",
    },
};

export const GUIDE_MEDIA = {
    "skin-concern": TREATMENT_MEDIA["skin-concern"],
    hair: TREATMENT_MEDIA.hair,
    reception: { src: CLINIC_MEDIA.receptionWide, position: "center" },
};
