import { CLINIC_MEDIA } from "./clinic-media";

export const TREATMENT_MEDIA: Readonly<
    Record<string, {
        src: string;
        position: string;
    }>
> = {
    "skin-concern": {
        src: "/images/treatments/skin-concern.jpg",
        position: "center",
    },
    "cosmetic-procedures": {
        src: "/images/treatments/cosmetic-procedures.jpg",
        position: "center 42%",
    },
    "medical-facials": {
        src: "/images/treatments/medical-facials.jpg",
        position: "center 45%",
    },
    hair: {
        src: "/images/treatments/hair.jpg",
        position: "center 40%",
    },
    laser: {
        src: "/images/treatments/laser.jpg",
        position: "center 55%",
    },
    "minor-procedures": {
        src: "/images/treatments/minor-procedures.jpg",
        position: "center",
    },
};

export const GUIDE_MEDIA = {
    "skin-concern": TREATMENT_MEDIA["skin-concern"],
    hair: TREATMENT_MEDIA.hair,
    reception: { src: CLINIC_MEDIA.receptionWide, position: "center" },
};
