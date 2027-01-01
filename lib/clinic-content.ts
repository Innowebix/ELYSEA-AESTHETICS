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
  {
    question: "How do I choose a skin clinic in Bharuch?",
    answer: "Check who will examine your skin, their qualifications and what the consultation fee covers. For acne, scars or pigmentation, ask how the clinician compares options and how follow-up costs are explained.",
  },
  {
    question: "Which is the best skin or hair clinic in Bharuch?",
    answer: "No official body ranks clinics, so compare them on facts you can check: who will see you, their qualifications and registration number, the full cost and how follow-up works. Our guides to choosing a skin clinic and a hair clinic list the questions to ask.",
  },
  {
    question: "Is Elysea Aesthetics the same as Elysèa Aesthetic Clinic?",
    answer: `Yes. The clinic's name is ${CLINIC.name}, and it is also written as ${CLINIC.alternateNames.join(" or ")}. Appointments take place in Zadeshwar, ${CLINIC.city}.`,
  },
  {
    question: "Which appointment should I request for hair fall?",
    answer: "Ask for a hair and scalp consultation. Tell the clinic whether you want to discuss shedding, thinning, patches or dandruff. You can request an appointment without selecting a procedure.",
  },
  {
    question: "Can I ask about acne scars and pigmentation together?",
    answer: "Mention both concerns when you contact the clinic. Ask how much time to reserve and whether a single consultation can cover both questions.",
  },
  {
    question: "Is a WhatsApp enquiry a confirmed booking?",
    answer: "Please wait for the clinic to confirm a date and time before travelling. Include your preferred day and whether you need a skin or hair consultation in your initial message.",
  },
  {
    question: "Where do I go if I am travelling from another city?",
    answer: "Appointments take place in Zadeshwar, Bharuch. Our directions page provides routes from Ankleshwar, Surat, Vadodara, Anand, Nadiad, Ahmedabad and Mumbai. Choose your starting city and adjust the departure address in Maps.",
  },
  {
    question: "What should I check before booking return travel?",
    answer: "Ask how long to allow for the visit, whether you are booking a consultation only and when another visit might be needed. Let the clinic know if you have a fixed train or bus departure.",
  },
];

export const MEDICAL_DISCLAIMER = {
    description: `Information on this website describes the services available at ${CLINIC.name} and is intended for general informational purposes.`,
    paragraphs: [
        "Website content is not a substitute for personalised medical advice, diagnosis or treatment. Individual requirements may differ. Please contact the clinic directly for information about a particular service.",
        "Treatment suitability and relevant details should be discussed with the clinic before proceeding.",
    ],
} as const;
