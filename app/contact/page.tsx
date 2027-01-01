import EnquiryBand from "@/components/enquiry-band";
import { Flutes } from "@/components/flutes";
import type { Metadata } from "next";
import Link from "next/link";

import {
    ArrowDown,
    ArrowUpRight,
    MessageCircle,
} from "lucide-react";

import JsonLd from "@/components/json-ld";

import { CLINIC, createWhatsAppUrl } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { createPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema, getClinicSchema } from "@/lib/schema";

import VisitDetails from "./visit-details";
import styles from "./contact.module.css";

export const metadata: Metadata = createPageMetadata({
    title: `Contact ${CLINIC.name} in Zadeshwar, ${CLINIC.city}`,
    description:
        `Request an appointment at ${CLINIC.name} in Zadeshwar, ${CLINIC.city}. Find opening hours, directions and contact details for calls and WhatsApp.`,
    pathname: "/contact",
    indexable: true,
});

const container =
    "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";


const whatsappUrl = createWhatsAppUrl(
    `Hello ${CLINIC.name}, I would like to request an appointment.`
);

export default function ContactPage() {
    return (
        <div className="relative bg-porcelain text-plum">

            <JsonLd data={getClinicSchema()} />
            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", pathname: "/" },
                    { name: "Contact Us", pathname: "/contact" },
                ])}
            />

            {/* 01 — The concierge cover */}

            <header className={styles.hero}>

                <div className={container}>

                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-3 text-xs
                            font-medium text-plum/75"
                    >
                        <Link href="/" className="hover:text-wine">
                            Home
                        </Link>

                        <span aria-hidden="true">/</span>

                        <span aria-current="page">Contact Us</span>
                    </nav>

                    <div className={styles.heroComposition}>

                        <div className={styles.heroContent}>

                            <h1 className={styles.heroTitle}>
                                Contact the clinic
                            </h1>

                            <div className={styles.heroDescription}>

                                <p className="max-w-md text-[17px] leading-relaxed text-plum/85">

                                    Message, call or email to ask about a treatment or request an appointment. The clinic confirms every booking before you travel.

                                </p>

                            </div>

                            <div className={styles.heroActions}>

                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex min-h-[52px]
                                        items-center justify-center gap-4
                                        rounded-full bg-plum px-7 py-3
                                        text-sm font-semibold text-cream
                                        transition-colors hover:bg-ink"
                                >

                                    <MessageCircle
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                    />

                                    Message on WhatsApp

                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-4 w-4
                                            motion-safe:transition-transform
                                            motion-safe:group-hover:-translate-y-1
                                            motion-safe:group-hover:translate-x-1"
                                    />

                                </a>

                                <a
                                    href="#visit"
                                    className="group inline-flex min-h-11
                                        items-center gap-3 text-sm
                                        font-semibold text-wine"
                                >

                                    Find the clinic

                                    <ArrowDown
                                        aria-hidden="true"
                                        className="h-4 w-4
                                            motion-safe:transition-transform
                                            motion-safe:group-hover:translate-y-1"
                                    />

                                </a>

                            </div>

                        </div>

                        {/* Authentic clinic photography */}

                        <figure className={styles.heroPhotograph}>

                            <div className={styles.photoFrame}>

                                <Flutes
                                    src={CLINIC_MEDIA.receptionPortrait}
                                    alt="Reception interior at Elysèa Aesthetic Clinic"
                                    sizes="(min-width:1024px) 38vw, 100vw"
                                    ribs={7}
                                />

                            </div>

                        </figure>

                    </div>

                </div>

            </header>

            {/* 02 — Integrated concierge communication panel */}

            <EnquiryBand id="appointment" />

            {/* 03 — Map, address and visiting hours */}

            <VisitDetails />

            <section id="travel" aria-labelledby="travel-title" className="scroll-mt-28 bg-cream py-16 sm:py-24">
                <div className={`${container} grid gap-9 lg:grid-cols-2 lg:gap-16`}>
                    <div>
                        <h2 id="travel-title" className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                            Plan your trip to {CLINIC.city}.
                        </h2>
                        <p className="mt-5 max-w-lg text-sm leading-7 text-plum/80">
                            Our clinic is at {CLINIC.address1}, {CLINIC.city}.
                            Before you travel, confirm your appointment and ask how long to allow
                            for the visit and whether you may need to return for follow-up.
                        </p>
                        <Link href="/insights/visiting-bharuch-for-a-consultation"
                            className="mt-4 block text-sm font-semibold underline underline-offset-4">
                            What to check before booking return travel
                        </Link>
                        <a href={createWhatsAppUrl("Hello, I am travelling to Bharuch. Could you confirm an appointment time and how long to allow for my visit?")}
                            className="mt-4 inline-flex min-h-12 items-center gap-2 font-semibold underline underline-offset-4">
                            Check availability on WhatsApp <ArrowUpRight aria-hidden="true" size={16} />
                        </a>
                    </div>
                    <div>
                        <h3 className="font-display text-2xl">Get directions from your city</h3>
                        <p className="mt-2 text-sm leading-6 text-plum/80">
                            Choose a starting city in Google Maps, then adjust the departure point for your route.
                        </p>
                        <ul className="mt-5 grid gap-x-6 sm:grid-cols-2">
                            {["Ankleshwar", "Surat", "Vadodara", "Anand", "Nadiad", "Ahmedabad", "Mumbai"].map(city => (
                                <li key={city} className="border-t border-plum/15">
                                    <a href={`${CLINIC.mapsDirectionsUrl}&origin=${encodeURIComponent(city + (city === "Mumbai" ? ", Maharashtra" : ", Gujarat"))}`}
                                        aria-label={`Directions from ${city} to ${CLINIC.name} in ${CLINIC.city}`}
                                        className="flex min-h-14 items-center justify-between gap-2 text-sm font-semibold hover:text-wine">
                                        {city} <ArrowUpRight aria-hidden="true" size={16} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* 04 — Before your consultation */}

            <section
                aria-labelledby="preparation-title"
                className="border-y border-plum/10
                    bg-cream py-16 sm:py-24 lg:py-28"
            >

                <div className={container}>

                    <div className="grid items-start gap-12
                        lg:grid-cols-12 lg:gap-20">

                        <div className="lg:col-span-5">

                            <h2
                                id="preparation-title"
                                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                            >
                                Before your visit
                            </h2>

                            <p className="mt-6 max-w-sm text-[15px]
                                leading-[1.85] text-plum/80">

                                A few pages that answer most questions
                                people ask before a first appointment.

                            </p>

                        </div>

                        <div className="lg:col-span-7">

                            {[
                                {
                                    title: "See all treatments",
                                    description:
                                        "Skin, hair, facial, laser and minor procedures.",
                                    href: "/treatments",
                                },
                                {
                                    title: "Meet your doctor",
                                    description:
                                        "Qualifications, registration and experience.",
                                    href: "/about",
                                },
                                {
                                    title: "See the clinic",
                                    description:
                                        "Photographs of the reception.",
                                    href: "/our-clinic",
                                },
                                {
                                    title: "Common questions",
                                    description:
                                        "Prices, hours, bookings and travel.",
                                    href: "/faq",
                                },
                            ].map((item) => (

                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={styles.discoveryLink}
                                >

                                    <div>

                                        <h3 className="font-display
                                            text-2xl font-medium
                                            tracking-tight sm:text-3xl">

                                            {item.title}

                                        </h3>

                                        <p className="mt-2 max-w-md
                                            text-sm leading-relaxed
                                            text-plum/80">

                                            {item.description}

                                        </p>

                                    </div>

                                    <span className={styles.discoveryArrow}>

                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="h-5 w-5"
                                        />

                                    </span>

                                </Link>

                            ))}

                        </div>

                    </div>

                </div>

            </section>

            {/* 05 — Closing invitation */}

        </div>
    );
}
