import {
  Droplets,
  Flower2,
  Leaf,
  ScanFace,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* *
 * Authoritative Elysèa clinic information.
 * Existing clinic information; verification is required before release.
 */
const CITY = "Bharuch";
const REGION = "Gujarat";
const COUNTRY = "India";
/** Two-letter country code, which Google asks for in structured data. */
const COUNTRY_CODE = "IN";
const PIN_CODE = "392011";

const ADDRESS_LINE_1 =
  "FF-52, Sharnam Sky, beside Jhulelal Hospital, Zadeshwar Chowkdi";

const ADDRESS_LOCALITY = "Ganesh Shrishti, Zadeshwar";

const ADDRESS_LINE_2 = `${ADDRESS_LOCALITY}, ${CITY}, ${REGION} ${PIN_CODE}`;

const PHONE = "+91 81411 15873";
const PHONE_E164 = PHONE.replace(/\s/g, "");

const EMAIL = "elysea.aesthetics@gmail.com";

// The clinic's own pin on its Google listing. The numbers inside mapsEmbedUrl
// are only the centre of that map view, so do not copy them here.
const COORDINATES = {
  latitude: 21.7251636,
  longitude: 73.0392982,
} as const;

const DOCTOR_NAME = {
  prefix: "Dr. Vrujal",
  suffix: "Mistry",
} as const;

const DOCTOR_EXPERIENCE_YEARS = 8;

/* *
 * Public clinic configuration.
 *
 * Existing values must be confirmed by the clinic
 * before public release.
 */
export const CLINIC = {
  name: "Elysèa Aesthetic Clinic",
  brandName: "ELYSÈA",

  /** Other spellings people and listings use for the same clinic. */
  alternateNames: ["Elysea Aesthetic Clinic", "Elysea Aesthetics"],

  city: CITY,
  region: REGION,
  country: COUNTRY,
  countryCode: COUNTRY_CODE,

  address1: ADDRESS_LINE_1,
  streetAddress: `${ADDRESS_LINE_1}, ${ADDRESS_LOCALITY}`,
  cityRegion: `${CITY}, ${REGION}`,

  address2: ADDRESS_LINE_2,

  fullAddress: `${ADDRESS_LINE_1}, ${ADDRESS_LINE_2}, ${COUNTRY}`,

  pinCode: PIN_CODE,

  phone: PHONE,
  phoneHref: `tel:${PHONE_E164}`,
  whatsappNumber: PHONE_E164.replace(/^\+/, ""),

  email: EMAIL,
  emailHref: `mailto:${EMAIL}`,

  rating: 4.8,
  googleReviewCount: 28,

  /**
   * ? Read from the clinic's Google listing on the date below. Update all three together.
   */
  reviewSource: "Google",
  reviewVerifiedOn: "2027-01-01" as string | null,
  reviewsUrl: "https://www.google.com/maps?cid=9265501118067219012",

  timezone: "Asia/Kolkata",
  timezoneLabel: "IST",

  coordinates: COORDINATES,

  mapsUrl: "https://maps.app.goo.gl/b64q4EErcJeBsH5z5",

  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12397.67144335569!2d73.03165271348787!3d21.726097808591486!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be021a386abab55%3A0x8095ac2d18619a44!2sElysea%20Aesthetic%20Clinic!5e1!3m2!1sen!2sin!4v1795422876863!5m2!1sen!2sin",

  mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${COORDINATES.latitude},${COORDINATES.longitude}`)}`,

  doctor: {
    name: `${DOCTOR_NAME.prefix} ${DOCTOR_NAME.suffix}`,
    nameParts: DOCTOR_NAME,
    qualifications: "BHMS · PGDAM",
    registrationNumber: "G-25110",
    designation: "Consultant Aesthetic Physician",
    additionalDesignations: "Cosmetologist and Trichologist",
    experience: `${DOCTOR_EXPERIENCE_YEARS}+ years of experience in the medical field`,
    experienceYears: DOCTOR_EXPERIENCE_YEARS,
  },

  /** The clinic's own public profiles, for structured data only. */
  profiles: [
    "https://www.google.com/maps?cid=9265501118067219012",
    "https://www.instagram.com/elysea.aesthetics/",
  ],

  // These add icons to the footer. Configure only after receiving the clinic's actual profile URLs.
  instagram: "",
  facebook: "",
  youtube: "",
} as const;

/* *
  	!Opening hours supplied by the clinic.
 	!JavaScript day: Sunday = 0, Monday = 1 ... Saturday = 6.
 */
type ClinicScheduleEntry = {
  label: string;
  jsDay: number;
  opens: string | null;
  closes: string | null;
};

const STANDARD_HOURS = {
  opens: "10:00",
  closes: "19:00",
} as const;

const WEEKLY_SCHEDULE: readonly ClinicScheduleEntry[] = [
  { label: "Monday", jsDay: 1, ...STANDARD_HOURS },
  { label: "Tuesday", jsDay: 2, ...STANDARD_HOURS },
  { label: "Wednesday", jsDay: 3, ...STANDARD_HOURS },
  { label: "Thursday", jsDay: 4, ...STANDARD_HOURS },
  { label: "Friday", jsDay: 5, ...STANDARD_HOURS },
  { label: "Saturday", jsDay: 6, ...STANDARD_HOURS },
  { label: "Sunday", jsDay: 0, opens: "10:00", closes: "14:00" },
];

function formatClinicTime(value: string): string {
  if (!/^([01][0-9]|2[0-3]):[0-5][0-9]$/.test(value)) {
    throw new Error("Invalid clinic time: " + value);
  }

  const [hours, minutes] = value.split(":").map(Number);

  const period = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  return displayHours + ":" + String(minutes).padStart(2, "0") + " " + period;
}

export const HOURS = WEEKLY_SCHEDULE.map((entry) => {
  const { opens, closes } = entry;

  if (opens === null && closes === null) {
    return {
      ...entry,
      closed: true,
      time: "Closed",
    };
  }

  if (opens === null || closes === null || opens >= closes) {
    throw new Error("Invalid clinic schedule for " + entry.label);
  }

  return {
    ...entry,
    closed: false,
    time: formatClinicTime(opens) + " – " + formatClinicTime(closes),
  };
});

export const HOURS_SUMMARY = HOURS.map(
  (row) => row.label + ": " + row.time,
).join("; ");

export const HOURS_GROUPS = HOURS.reduce<
  Array<{ days: string[]; time: string }>
>((groups, row) => {
  const previous = groups[groups.length - 1];

  if (previous?.time === row.time) {
    previous.days.push(row.label);
  } else {
    groups.push({
      days: [row.label],
      time: row.time,
    });
  }

  return groups;
}, []).map(({ days, time }) => ({
  label: days.length === 1 ? days[0] : days[0] + " – " + days[days.length - 1],
  time,
}));

const clinicWeekdayFormatter = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  timeZone: CLINIC.timezone,
});

export function getClinicWeekday(date: Date = new Date()): string {
  return clinicWeekdayFormatter.format(date);
}

/**
 * Generate WhatsApp enquiry links consistently throughout the website.
 * This creates an enquiry, not an appointment confirmation.
 */
export function createWhatsAppUrl(
  message = `Hello ${CLINIC.name}, I would like to enquire about your services.`,
): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Complete service catalogue based on the clinic brochure.
 * Do not add prices or treatment durations without clinic confirmation.
 */
export type ClinicServiceCategory = {
  number: string;
  name: string;
  subtitle: string;
  icon: LucideIcon;
  services: readonly string[];
};

export const SERVICE_CATEGORIES: readonly ClinicServiceCategory[] = [
  {
    number: "01",
    name: "Skin Concern",
    subtitle: "Skin care",
    icon: ScanFace,
    services: [
      "Acne & Acne Scar Treatment",
      "Anti-Ageing & Wrinkle Reduction",
      "Melasma & Pigmentation Treatment",
      "Skin Rejuvenation",
    ],
  },
  {
    number: "02",
    name: "Cosmetic Procedure",
    subtitle: "Aesthetic procedures",
    icon: Sparkles,
    services: [
      "Microdermabrasion",
      "Chemical Peels",
      "Mesotherapy",
      "Microneedling",
      "PRP & GFC Therapy",
      "RF Skin Tightening",
      "LED Light Therapy",
    ],
  },
  {
    number: "03",
    name: "Medical Facials",
    subtitle: "Facial treatments",
    icon: Flower2,
    services: [
      "Hydra Facial",
      "Oxy Facial",
      "Carbon Laser Facial",
      "Vampire (PRP) Facial",
      "Korean Glass Skin Facial",
    ],
  },
  {
    number: "04",
    name: "Hair",
    subtitle: "Hair & scalp care",
    icon: Leaf,
    services: [
      "Hair Fall Diagnosis",
      "Hair Loss Treatment",
      "Anti-dandruff Treatment",
      "Alopecia Management",
      "Hair Mesotherapy",
      "Hair Microneedling",
      "PRP And GFC Therapy",
      "LED Light Therapy",
    ],
  },
  {
    number: "05",
    name: "Laser",
    subtitle: "Laser treatments",
    icon: Zap,
    services: [
      "Laser Hair Reduction",
      "Beard Shaping",
      "Tattoo Removal",
      "Carbon Laser Peel",
      "Laser Skin Toning",
    ],
  },
  {
    number: "06",
    name: "Minor Procedures",
    subtitle: "Clinical procedures",
    icon: Droplets,
    services: [
      "Ear Lobe Repair",
      "Nail Avulsion",
      "Wart And Skin Tag Excision",
      "Mole Removal",
      "Milia Extraction",
    ],
  },
] as const;
