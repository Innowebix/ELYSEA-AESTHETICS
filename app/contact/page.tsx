import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowDown,
    ArrowUpRight,
    Mail,
    MessageCircle,
    Phone,
} from "lucide-react";

import JsonLd from "@/components/json-ld";

import { CLINIC, createWhatsAppUrl } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { createPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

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

const eyebrow =
    "text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-text";

const whatsappUrl = createWhatsAppUrl(
    `Hello ${CLINIC.name}, I would like to request an appointment.`
);

const contactMethods = [
    {
        number: "01",
        title: "Request an appointment.",
        label: "WhatsApp",
        description: "Message us on WhatsApp to confirm availability.",
        href: whatsappUrl,
        external: true,
        icon: MessageCircle,
    },
    {
        number: "02",
        title: "Speak to us.",
        label: CLINIC.phone,
        description: "Contact the clinic directly by telephone.",
        href: CLINIC.phoneHref,
        external: false,
        icon: Phone,
    },
    {
        number: "03",
        title: "Write to us.",
        label: CLINIC.email,
        description: "For general information and enquiries.",
        href: CLINIC.emailHref,
        external: false,
        icon: Mail,
    },
];

export default function ContactPage() {
    return (
        <div className="relative bg-porcelain text-plum">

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
                        <Link href="/" className="hover:text-copper-text">
                            Home
                        </Link>

                        <span aria-hidden="true">/</span>

                        <span aria-current="page">Contact Us</span>
                    </nav>

                    <div className={styles.heroComposition}>

                        <span
                            aria-hidden="true"
                            className={styles.watermark}
                        >
                            ELYSÈA
                        </span>

                        <div className={styles.heroContent}>

                            <div className="flex items-center gap-3">

                                <span
                                    aria-hidden="true"
                                    className="h-px w-9 bg-copper"
                                />

                                <p className={eyebrow}>
                                    Connect with Elysèa
                                </p>

                            </div>

                            <h1 className={styles.heroTitle}>

                                <span className={styles.titleMask}>
                                    <span>Let&apos;s begin</span>
                                </span>

                                <span className={styles.titleMask}>
                                    <span className={styles.titleAccent}>
                                        with you.
                                    </span>
                                </span>

                            </h1>

                            <div className={styles.heroDescription}>

                                <p className="font-display text-2xl
                                    leading-snug tracking-tight sm:text-3xl">

                                    Your questions. Your concerns.
                                    <br />

                                    Your next chapter.

                                </p>

                                <p className="mt-5 max-w-md text-sm
                                    leading-[1.9] text-plum/80
                                    sm:text-[15px]">

                                    Whether you are exploring aesthetic
                                    treatments or planning your first
                                    consultation, our clinic is here
                                    to help you understand your options.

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

                                    Start a conversation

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
                                        font-semibold text-copper-text"
                                >

                                    Plan your visit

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

                                <Image
                                    src={CLINIC_MEDIA.receptionPortrait}
                                    alt="Reception interior at Elysèa Aesthetic Clinic"
                                    fill
                                    priority
                                    sizes="(min-width:1024px) 38vw, 100vw"
                                    className={styles.heroImage}
                                />

                                <div
                                    aria-hidden="true"
                                    className={styles.photoLighting}
                                />

                                <div className={styles.photoCaption}>

                                    <p className="text-[10px] font-semibold
                                        uppercase tracking-[0.18em]">
                                        A personal welcome
                                    </p>

                                    <p className="mt-2 font-display text-3xl">
                                        Elysèa.
                                    </p>

                                </div>

                            </div>

                            <figcaption className={styles.photoFooter}>

                                <span>Our clinic</span>

                                <span>{CLINIC.cityRegion}</span>

                            </figcaption>

                        </figure>

                    </div>

                </div>

            </header>

            {/* 02 — Integrated concierge communication panel */}

            <section
                id="appointment"
                tabIndex={-1}
                aria-label="Request an appointment"
                className={`${styles.concierge} scroll-mt-28`}
            >

                <div className={container}>

                    <div className={styles.contactGrid}>

                        {contactMethods.map((method) => {

                            const Icon = method.icon;

                            return (
                                <a
                                    key={method.number}
                                    href={method.href}
                                    target={
                                        method.external
                                            ? "_blank"
                                            : undefined
                                    }
                                    rel={
                                        method.external
                                            ? "noopener noreferrer"
                                            : undefined
                                    }
                                    className={styles.contactMethod}
                                >

                                    <div className={styles.methodTop}>

                                        <span className="text-[11px]
                                            font-semibold tracking-widest
                                            text-gild">
                                            {method.number}
                                        </span>

                                        <span className={styles.methodIcon}>

                                            <Icon
                                                aria-hidden="true"
                                                className="h-5 w-5"
                                            />

                                        </span>

                                    </div>

                                    <div className="relative mt-7">

                                        <h2 className="font-display
                                            text-[clamp(1.8rem,2.7vw,2.7rem)]
                                            font-medium leading-tight
                                            tracking-[-0.025em]">

                                            {method.title}

                                        </h2>

                                        <p className="mt-3 text-sm
                                            leading-relaxed text-cream/85">

                                            {method.description}

                                        </p>

                                    </div>

                                    <div className={styles.methodBottom}>

                                        <span className="min-w-0
                                            break-words text-sm
                                            font-semibold">

                                            {method.label}

                                        </span>

                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className={styles.methodArrow}
                                        />

                                    </div>

                                </a>
                            );
                        })}

                    </div>

                </div>

            </section>

            {/* 03 — Map, address and visiting hours */}

            <VisitDetails />

            <section id="travel" aria-labelledby="travel-title" className="scroll-mt-28 bg-cream py-16 sm:py-24">
                <div className={`${container} grid gap-9 lg:grid-cols-2 lg:gap-16`}>
                    <div>
                        <p className={eyebrow}>Visiting from another city</p>
                        <h2 id="travel-title" className="mt-5 font-display text-4xl tracking-tight sm:text-5xl">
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
                                        className="flex min-h-14 items-center justify-between gap-2 text-sm font-semibold hover:text-copper-text">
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

                            <p className={eyebrow}>
                                Before your visit
                            </p>

                            <h2
                                id="preparation-title"
                                className="mt-6 font-display
                                    text-[clamp(2.8rem,5vw,5rem)]
                                    font-medium leading-[1.05]
                                    tracking-[-0.045em]"
                            >

                                A little more

                                <span className="block italic
                                    text-copper-text">

                                    peace of mind.

                                </span>

                            </h2>

                            <p className="mt-6 max-w-sm text-[15px]
                                leading-[1.85] text-plum/80">

                                Explore the clinic and available
                                treatments before starting
                                a conversation with us.

                            </p>

                        </div>

                        <div className="lg:col-span-7">

                            {[
                                {
                                    title: "Explore our treatments",
                                    description:
                                        "Discover our skin, hair, facial, laser and aesthetic treatment collections.",
                                    href: "/treatments",
                                },
                                {
                                    title: "Meet your doctor",
                                    description:
                                        "Learn more about the professional behind Elysèa.",
                                    href: "/about",
                                },
                                {
                                    title: "Discover our clinic",
                                    description:
                                        "Take a closer look at the clinic before your visit.",
                                    href: "/our-clinic",
                                },
                                {
                                    title: "Frequently asked questions",
                                    description:
                                        "Find answers to common enquiries before contacting us.",
                                    href: "/faq",
                                },
                            ].map((item, index) => (

                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={styles.discoveryLink}
                                >

                                    <span className="font-display
                                        text-2xl italic text-copper-text">

                                        {String(index + 1)
                                            .padStart(2, "0")}

                                    </span>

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

            <section className={styles.closing}>

                <div className={container}>

                    <div className="mx-auto max-w-4xl text-center">

                        <Image
                            src={CLINIC_MEDIA.brandEmblem}
                            alt=""
                            width={72}
                            height={72}
                            className="mx-auto h-[72px] w-[72px]
                                object-contain"
                        />

                        <p className={`${eyebrow} mt-6`}>
                            Elysèa Aesthetic Clinic
                        </p>

                        <h2 className="mt-5 font-display
                            text-[clamp(3rem,6.5vw,6rem)]
                            font-medium leading-[1.05]
                            tracking-[-0.05em]">

                            Every journey

                            <span className="block italic
                                text-copper-text">

                                begins somewhere.

                            </span>

                        </h2>

                        <p className="mx-auto mt-6 max-w-lg
                            text-[15px] leading-[1.85] text-plum/80">

                            We look forward to hearing from you.

                        </p>

                        <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-8 inline-flex min-h-[52px]
                                items-center gap-4 rounded-full
                                bg-plum px-7 py-3 text-sm
                                font-semibold text-cream
                                transition-colors hover:bg-ink"
                        >

                            <MessageCircle
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                            Connect with Elysèa

                            <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                        </a>

                    </div>

                </div>

            </section>

        </div>
    );
}
