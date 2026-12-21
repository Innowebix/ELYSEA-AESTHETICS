import type { Metadata } from "next";
import Image from "next/image";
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
import { getDoctorSchema } from "@/lib/schema";

import styles from "./about.module.css";

const doctor = CLINIC.doctor;

export const metadata: Metadata = createPageMetadata({
    title: `${doctor.name} – Cosmetologist in ${CLINIC.city} | Elysèa`,
    description:
        `Meet ${doctor.name}, ${doctor.qualifications}, Cosmetologist and Trichologist with ${doctor.experienceYears}+ years of experience. Visit ${CLINIC.name} in ${CLINIC.city}.`,
    pathname: "/about",
    indexable: true,
});

const whatsappUrl = createWhatsAppUrl(
    `Hello ${CLINIC.name}, I would like to enquire about a consultation with ${doctor.name}.`
);

const container =
    "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";

const eyebrow =
    "text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-text";

const consultationSteps = [
    {
        number: "01",
        title: "Understanding.",
        description:
            "Begin by discussing your concerns, relevant medical history and personal expectations.",
    },
    {
        number: "02",
        title: "Consideration.",
        description:
            "Explore suitable options, alternatives, potential risks and realistic expectations with the clinician.",
    },
    {
        number: "03",
        title: "Clarity.",
        description:
            "Understand preparation, aftercare, costs and the proposed next steps before making a decision.",
    },
];

export default function AboutPage() {
    return (
        <div className="relative bg-porcelain text-plum">

            <JsonLd data={getDoctorSchema()} />

            {/* 01 — Editorial cover */}

            <header className={styles.hero}>

                <div className={container}>

                    <nav
                        aria-label="Breadcrumb"
                        className="relative z-10 flex items-center
                            gap-3 text-xs font-medium text-plum/75"
                    >
                        <Link
                            href="/"
                            className="hover:text-copper-text"
                        >
                            Home
                        </Link>

                        <span aria-hidden="true">/</span>

                        <span aria-current="page">
                            About Us
                        </span>
                    </nav>

                    <div className={styles.cover}>

                        <span
                            aria-hidden="true"
                            className={styles.brandWatermark}
                        >
                            ELYSÈA
                        </span>

                        {/* Main editorial typography */}

                        <div className={styles.coverContent}>

                            <div className={styles.coverEyebrow}>

                                <span aria-hidden="true" />

                                The person behind Elysèa

                            </div>

                            <h1 className={styles.coverTitle}>

                                <span className={styles.titleMask}>
                                    <span>Care is</span>
                                </span>

                                <span className={styles.titleMask}>
                                    <span className={styles.titleAccent}>
                                        personal.
                                    </span>
                                </span>

                            </h1>

                            <p className={styles.coverDescription}>
                                Aesthetic care begins with
                                understanding the individual,
                                their concerns and their expectations.
                            </p>

                            <div className={styles.coverIdentity}>

                                <p className="font-display text-2xl
                                    font-medium tracking-tight sm:text-3xl">

                                    {doctor.name}

                                </p>

                                <p className="mt-2 text-xs
                                    font-medium leading-relaxed
                                    text-copper-text sm:text-sm">

                                    {doctor.designation}

                                </p>

                            </div>

                            <a
                                href="#story"
                                className="group mt-7 inline-flex
                                    min-h-12 items-center gap-5
                                    rounded-full bg-plum px-6 py-3
                                    text-sm font-semibold text-cream
                                    transition-colors hover:bg-ink"
                            >

                                Meet your doctor

                                <ArrowDown
                                    aria-hidden="true"
                                    className="h-4 w-4
                                        motion-safe:transition-transform
                                        motion-safe:group-hover:translate-y-1"
                                />

                            </a>

                        </div>

                        {/* Architectural portrait */}

                        <figure className={styles.portrait}>

                            <div
                                aria-hidden="true"
                                className={styles.portraitOutline}
                            />

                            <div className={styles.portraitFrame}>

                                <Image
                                    src={CLINIC_MEDIA.doctorPortrait}
                                    alt={doctor.name}
                                    fill
                                    priority
                                    sizes="(min-width:1024px) 36vw, 90vw"
                                    className={styles.portraitImage}
                                />

                            </div>

                            <figcaption
                                className={styles.portraitCaption}
                            >

                                <span>Professional care</span>

                                <span>Personal attention</span>

                            </figcaption>

                        </figure>

                        {/* Editorial side rail */}

                        <aside
                            aria-label="Clinic location and experience"
                            className={styles.coverRail}
                        >

                            <div className={styles.railLocation}>

                                <span className={eyebrow}>
                                    Based in
                                </span>

                                <p className="mt-3 font-display
                                    text-2xl leading-tight">

                                    {CLINIC.city}

                                </p>

                                <p className="mt-1 text-xs
                                    text-plum/75">

                                    {CLINIC.region}, {CLINIC.country}

                                </p>

                            </div>

                            <div className={styles.railExperience}>

                                <p className={styles.experienceNumber}>

                                    {doctor.experienceYears}+

                                </p>

                                <p className="mt-2 text-xs
                                    leading-relaxed text-plum/80">

                                    Years of experience
                                    in the medical field

                                </p>

                            </div>

                        </aside>

                    </div>

                    {/* 02 — Professional identity strip */}

                    <dl className={styles.credentials}>

                        <div>

                            <dt>Qualifications</dt>

                            <dd>{doctor.qualifications}</dd>

                        </div>

                        <div>

                            <dt>Professional role</dt>

                            <dd>
                                {doctor.designation}
                                <span>
                                    {doctor.additionalDesignations}
                                </span>
                            </dd>

                        </div>

                        <div>

                            <dt>Registration number</dt>

                            <dd>{doctor.registrationNumber}</dd>

                        </div>

                    </dl>

                </div>

            </header>

            {/* 03 — The person behind the clinic */}

            <section
                id="story"
                aria-labelledby="story-title"
                className="scroll-mt-28 border-t
                    border-plum/10 bg-cream
                    py-16 sm:py-24 lg:py-32"
            >

                <div className={container}>

                    <div className="grid gap-10
                        lg:grid-cols-12 lg:gap-20">

                        <div className="lg:col-span-5">

                            <div className="flex items-center gap-3">

                                <span className="h-px w-9 bg-copper" />

                                <p className={eyebrow}>
                                    Meet your doctor
                                </p>

                            </div>

                            <h2
                                id="story-title"
                                className="mt-6 font-display
                                    text-[clamp(3rem,6vw,5.8rem)]
                                    font-medium leading-[1.02]
                                    tracking-[-0.05em]"
                            >

                                {doctor.nameParts.prefix}

                                <span className="block italic
                                    text-copper-text">

                                    {doctor.nameParts.suffix}

                                </span>

                            </h2>

                            <p className="mt-5 text-sm
                                font-semibold text-plum">

                                {doctor.designation}

                            </p>

                            <p className="mt-2 text-sm
                                leading-relaxed text-plum/80">

                                {doctor.additionalDesignations}

                            </p>

                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 inline-flex min-h-12
                                    items-center gap-3 rounded-full
                                    border border-plum/25 px-6 py-3
                                    text-sm font-semibold
                                    transition-colors
                                    hover:bg-plum hover:text-cream"
                            >

                                <MessageCircle
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                                Enquire about a consultation

                            </a>

                        </div>

                        <div className="lg:col-span-7">

                            <p className="font-display
                                text-[clamp(1.8rem,3.5vw,3.2rem)]
                                leading-[1.3] tracking-[-0.025em]">

                                Professional care.
                                <span className="italic
                                    text-copper-text">

                                    {" "}Personal attention.

                                </span>

                            </p>

                            <div className="mt-7 max-w-2xl
                                space-y-5 text-[15px]
                                leading-[1.9] text-plum/80">

                                <p>
                                    {doctor.name} brings
                                    {" "}{doctor.experienceYears}+
                                    years of experience in the
                                    medical field. Her qualifications
                                    and professional background form
                                    part of the clinical identity of
                                    {CLINIC.name}.
                                </p>

                                <p>
                                    Located in Zadeshwar,
                                    {CLINIC.city}, the clinic offers
                                    services across skin concerns,
                                    cosmetic procedures, medical
                                    facials, hair and scalp care,
                                    laser treatments and minor
                                    procedures.
                                </p>

                                <p>
                                    A consultation provides an
                                    opportunity to discuss individual
                                    concerns, treatment suitability
                                    and available options.
                                </p>

                            </div>

                            <div className="mt-10 border-t
                                border-plum/15 pt-7">

                                <Link
                                    href="/treatments"
                                    className="group inline-flex
                                        min-h-11 items-center gap-4
                                        text-sm font-semibold
                                        text-copper-text"
                                >

                                    Explore our treatment collection

                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-4 w-4
                                            motion-safe:transition-transform
                                            motion-safe:group-hover:-translate-y-1
                                            motion-safe:group-hover:translate-x-1"
                                    />

                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* 04 — Cinematic philosophy chapter */}

            <section
                aria-labelledby="philosophy-title"
                className={styles.philosophy}
            >

                <div className={styles.philosophyMedia}>

                    <Image
                        src={CLINIC_MEDIA.logoWall}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 65vw, 100vw"
                        className="object-cover"
                    />

                </div>

                <div
                    aria-hidden="true"
                    className={styles.philosophyLighting}
                />

                <div className={`${container} relative z-10`}>

                    <div className="max-w-2xl">

                        <p className="text-[11px]
                            font-semibold uppercase
                            tracking-[0.24em] text-gild">

                            Our approach

                        </p>

                        <h2
                            id="philosophy-title"
                            className="mt-7 font-display
                                text-[clamp(3rem,6.5vw,6.2rem)]
                                font-medium leading-[1.04]
                                tracking-[-0.045em]"
                        >

                            More than
                            <br />

                            aesthetic care.

                            <span className="mt-2 block
                                italic text-gild">

                                Individual attention.

                            </span>

                        </h2>

                        <div className="my-8 h-px w-20 bg-gild/70" />

                        <p className="max-w-md text-[15px]
                            leading-[1.9] text-cream/90">

                            Every individual brings different
                            concerns, expectations and circumstances.
                            Understanding those differences is an
                            important starting point when discussing
                            aesthetic treatment options.

                        </p>

                        <Link
                            href="/contact"
                            className="mt-9 inline-flex
                                min-h-12 items-center gap-5
                                rounded-full bg-cream px-6 py-3
                                text-sm font-semibold text-plum
                                transition-colors hover:bg-sand"
                        >

                            Start a conversation

                            <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                        </Link>

                    </div>

                </div>

            </section>

            {/* 05 — Open editorial care journey */}

            <section
                aria-labelledby="approach-title"
                className="py-16 sm:py-24 lg:py-32"
            >

                <div className={container}>

                    <div className="mx-auto max-w-3xl text-center">

                        <p className={eyebrow}>
                            A more personal experience
                        </p>

                        <h2
                            id="approach-title"
                            className="mt-5 font-display
                                text-[clamp(2.8rem,5.8vw,5.2rem)]
                                font-medium leading-[1.05]
                                tracking-[-0.045em]"
                        >

                            It begins with

                            <span className="block italic
                                text-copper-text">

                                understanding.

                            </span>

                        </h2>

                        <p className="mx-auto mt-6 max-w-xl
                            text-[15px] leading-[1.85]
                            text-plum/80">

                            Three important considerations
                            when exploring aesthetic care
                            and preparing for a consultation.

                        </p>

                    </div>

                    <ol className={styles.careJourney}>

                        {consultationSteps.map((step) => (

                            <li
                                key={step.number}
                                className={styles.journeyStep}
                            >

                                <span className={styles.stepNumber}>

                                    {step.number}

                                </span>

                                <h3 className="mt-5 font-display
                                    text-3xl font-medium
                                    tracking-tight sm:text-4xl">

                                    {step.title}

                                </h3>

                                <p className="mt-4 max-w-sm
                                    text-sm leading-[1.85]
                                    text-plum/80">

                                    {step.description}

                                </p>

                            </li>

                        ))}

                    </ol>

                </div>

            </section>

            {/* 06 — Architectural clinic editorial */}

            <section
                aria-labelledby="clinic-title"
                className="border-y border-plum/10 bg-cream
                    py-16 sm:py-24 lg:py-32"
            >

                <div className={container}>

                    <div className="mb-12 grid items-end
                        gap-6 lg:grid-cols-12">

                        <div className="lg:col-span-8">

                            <p className={eyebrow}>
                                The Elysèa environment
                            </p>

                            <h2
                                id="clinic-title"
                                className="mt-5 font-display
                                    text-[clamp(2.8rem,5.5vw,5rem)]
                                    font-medium leading-[1.05]
                                    tracking-[-0.04em]"
                            >

                                A place for

                                <span className="block italic
                                    text-copper-text">

                                    personal care.

                                </span>

                            </h2>

                        </div>

                        <div className="lg:col-span-4">

                            <p className="max-w-sm text-sm
                                leading-[1.85] text-plum/80">

                                Discover our clinic in
                                Zadeshwar, {CLINIC.city},
                                and learn more about the
                                environment behind Elysèa.

                            </p>

                        </div>

                    </div>

                    <div className={styles.clinicComposition}>

                        <figure className={styles.clinicMainPhoto}>

                            <Image
                                src={CLINIC_MEDIA.receptionWide}
                                alt="Reception at Elysèa Aesthetic Clinic"
                                fill
                                sizes="(min-width:1024px) 65vw, 100vw"
                                className="object-cover
                                    motion-safe:transition-transform
                                    motion-safe:duration-700
                                    motion-safe:hover:scale-[1.025]"
                            />

                        </figure>

                        <figure className={styles.clinicDetailPhoto}>

                            <Image
                                src={CLINIC_MEDIA.receptionPortrait}
                                alt="Interior detail of the clinic reception"
                                fill
                                sizes="(min-width:1024px) 30vw, 70vw"
                                className="object-cover
                                    motion-safe:transition-transform
                                    motion-safe:duration-700
                                    motion-safe:hover:scale-[1.025]"
                            />

                        </figure>

                        <div className={styles.clinicCaption}>

                            <div>

                                <p className={eyebrow}>
                                    {CLINIC.cityRegion}
                                </p>

                                <p className="mt-3 font-display
                                    text-2xl sm:text-3xl">

                                    Discover our clinic.

                                </p>

                            </div>

                            <Link
                                href="/our-clinic"
                                aria-label="Discover our clinic"
                                className="group grid h-14 w-14
                                    shrink-0 place-items-center
                                    rounded-full bg-plum text-cream
                                    transition-colors hover:bg-ink"
                            >

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-6 w-6
                                        motion-safe:transition-transform
                                        motion-safe:group-hover:-translate-y-1
                                        motion-safe:group-hover:translate-x-1"
                                />

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

            {/* 07 — Minimal closing experience */}

            <section
                aria-labelledby="closing-title"
                className={styles.closing}
            >

                <div className={container}>

                    <div className="mx-auto max-w-4xl text-center">

                        <div className={styles.closingEmblem}>

                            <Image
                                src={CLINIC_MEDIA.brandEmblem}
                                alt=""
                                fill
                                sizes="80px"
                                className="object-contain"
                            />

                        </div>

                        <p className={`${eyebrow} mt-6`}>
                            Your next chapter
                        </p>

                        <h2
                            id="closing-title"
                            className="mt-5 font-display
                                text-[clamp(3rem,6.5vw,6rem)]
                                font-medium leading-[1.03]
                                tracking-[-0.05em]"
                        >

                            Let&apos;s begin

                            <span className="block italic
                                text-copper-text">

                                with you.

                            </span>

                        </h2>

                        <p className="mx-auto mt-6 max-w-lg
                            text-[15px] leading-[1.85]
                            text-plum/80">

                            Connect with our clinic to discuss
                            your concerns and enquire about
                            consultation availability.

                        </p>

                        <div className="mt-9 flex flex-wrap
                            items-center justify-center gap-3">

                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12
                                    items-center gap-3 rounded-full
                                    bg-plum px-7 py-3
                                    text-sm font-semibold text-cream
                                    transition-colors hover:bg-ink"
                            >

                                <MessageCircle
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                                WhatsApp enquiry

                            </a>

                            <Link
                                href="/treatments"
                                className="inline-flex min-h-12
                                    items-center gap-3 rounded-full
                                    border border-plum/25 px-7 py-3
                                    text-sm font-semibold
                                    transition-colors
                                    hover:bg-cream"
                            >

                                Explore treatments

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}
