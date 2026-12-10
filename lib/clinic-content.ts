import { CLINIC, HOURS_SUMMARY, SERVICE_CATEGORIES } from "./clinic";

const CATEGORY_SUMMARY = SERVICE_CATEGORIES.map((category) => category.name).join(", ");

export const FAQS = [
  {
    question: "What services are available at Elysèa?",
    answer:
      `${CLINIC.name} offers these service categories: ${CATEGORY_SUMMARY}. Please explore our Treatments section for the listed services.`,
  },
  {
    question: "Who is the doctor at Elysèa?",
    answer:
      `${CLINIC.doctor.name} is ${CLINIC.name}'s ${CLINIC.doctor.designation}, ${CLINIC.doctor.additionalDesignations}. Her qualifications are ${CLINIC.doctor.qualifications}, and she has ${CLINIC.doctor.experience}.`,
  },
  {
    question: "Where is Elysèa Aesthetic Clinic located?",
    answer:
      `${CLINIC.name} is located at ${CLINIC.fullAddress}. Please use the Visit section for directions.`,
  },
  {
    question: "What are the clinic opening hours?",
    answer:
      HOURS_SUMMARY,
  },
  {
    question: "How can I enquire about treatments?",
    answer:
      `Contact ${CLINIC.name} by phone or WhatsApp at ${CLINIC.phone} to ask about a service or visit availability.`,
  },
  {
    question: "Where can I find treatment prices?",
    answer:
      `Prices are not listed on this website. Contact Elysèa directly at ${CLINIC.phone} to ask about current pricing.`,
  },
];

export const MEDICAL_DISCLAIMER = {
    description: `Information on this website describes the services available at ${CLINIC.name} and is intended for general informational purposes.`,
    paragraphs: [
        "Website content is not a substitute for personalised medical advice, diagnosis or treatment. Individual requirements may differ. Please contact the clinic directly for information about a particular service.",
        "Treatment suitability and relevant details should be discussed with the clinic before proceeding.",
    ],
} as const;
