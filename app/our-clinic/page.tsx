import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowDown,
    ArrowUpRight,
    Clock,
    MapPin,
    Maximize2,
    MessageCircle,
    Phone,
} from "lucide-react";

import JsonLd from "@/components/json-ld";

import {
    CLINIC,
    HOURS_GROUPS,
    createWhatsAppUrl,
} from "@/lib/clinic";

import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { createPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

import styles from "./clinic.module.css";

export const metadata: Metadata = createPageMetadata({
    title: `Our Clinic | ${CLINIC.name}`,
    description:
        `Explore photographs of ${CLINIC.name} and find out how to visit our clinic in ${CLINIC.cityRegion}.`,
    pathname: "/our-clinic",
    indexable: true,
});

const container =
    "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";

const eyebrow =
    "text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-text";

const whatsappUrl = createWhatsAppUrl(
    `Hello ${CLINIC.name}, I would like to enquire about visiting your clinic.`
);

export default function OurClinicPage() {
    return (
        <div className="relative bg-porcelain text-plum">

            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", pathname: "/" },
                    {
                        name: "Our Clinic",
                        pathname: "/our-clinic",
                    },
                ])}
            />

            {/* 01 — Architectural editorial cover */}

            <header className={styles.hero}>

                <div className={container}>

                    <nav
                        aria-label="Breadcrumb"
                        className="mb-8 flex items-center gap-3
                            text-xs font-medium text-plum/75"
                    >
                        <Link
                            href="/"
                            className="hover:text-copper-text"
                        >
                            Home
                        </Link>

                        <span aria-hidden="true">/</span>

                        <span aria-current="page">
                            Our Clinic
                        </span>

                    </nav>

                    <div className={styles.coverTopline}>

                        <div className="flex items-center gap-3">

                            <span
                                aria-hidden="true"
                                className="h-px w-9 bg-copper"
                            />

                            <p className={eyebrow}>
                                Inside Elysèa
                            </p>

                        </div>

                        <p className={styles.coverLocation}>
                            {CLINIC.cityRegion}
                        </p>

                    </div>

                    <div className={styles.coverStage}>

                        {/* Unobstructed architectural photograph */}

                        <figure className={styles.coverPhoto}>

                            <Image
                                src={CLINIC_MEDIA.receptionWide}
                                alt="Wide view of the reception at Elysèa Aesthetic Clinic"
                                fill
                                priority
                                sizes="(min-width:1440px) 1312px, 100vw"
                                className={styles.coverImage}
                            />

                            <a
                                href={CLINIC_MEDIA.receptionWide}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="View full reception photograph in a new tab"
                                className={styles.expandButton}
                            >
                                <Maximize2
                                    aria-hidden="true"
                                    className="h-5 w-5"
                                />
                            </a>

                        </figure>

                        {/* Integrated editorial title panel */}

                        <div className={styles.coverPanel}>

                            <div className={styles.coverPanelInner}>

                                <p className={eyebrow}>
                                    Welcome to our clinic
                                </p>

                                <h1 className={styles.heroTitle}>

                                    <span className={styles.titleMask}>
                                        <span>A space for</span>
                                    </span>

                                    <span className={styles.titleMask}>
                                        <span className={styles.titleAccent}>
                                            personal care.
                                        </span>
                                    </span>

                                </h1>

                                <p className={styles.heroDescription}>

                                    Discover the environment behind
                                    Elysèa through photographs of
                                    our clinic in Zadeshwar,
                                    {` ${CLINIC.city}`}.

                                </p>

                                <div className="mt-7 flex flex-wrap
                                    items-center gap-4">

                                    <a
                                        href="#results"
                                        className="group inline-flex
                                            min-h-12 items-center gap-4
                                            rounded-full bg-plum px-6
                                            py-3 text-sm font-semibold
                                            text-cream transition-colors
                                            hover:bg-ink"
                                    >

                                        Discover the space

                                        <ArrowDown
                                            aria-hidden="true"
                                            className="h-4 w-4
                                                motion-safe:transition-transform
                                                motion-safe:group-hover:translate-y-1"
                                        />

                                    </a>

                                    <a
                                        href="#plan-your-visit"
                                        className="inline-flex min-h-11
                                            items-center gap-2 text-sm
                                            font-semibold text-copper-text
                                            hover:underline"
                                    >

                                        Plan your visit

                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="h-4 w-4"
                                        />

                                    </a>

                                </div>

                            </div>

                        </div>

                        <span
                            aria-hidden="true"
                            className={styles.coverIndex}
                        >
                            01 / THE SPACE
                        </span>

                    </div>

                    <div className={styles.coverCaption}>

                        <span>{CLINIC.name}</span>

                        <span>Reception · {CLINIC.city}</span>

                    </div>

                </div>

            </header>

            {/* 02 — Architectural photographic exhibition */}

            <section
                id="results"
                aria-labelledby="gallery-title"
                className="scroll-mt-28 border-t border-plum/10
                    bg-cream py-16 sm:py-24 lg:py-32"
            >

                <div className={container}>

                    <div className="mb-12 grid items-end gap-6
                        lg:mb-20 lg:grid-cols-12">

                        <div className="lg:col-span-8">

                            <p className={eyebrow}>
                                Through our lens
                            </p>

                            <h2
                                id="gallery-title"
                                className="mt-5 font-display
                                    text-[clamp(3rem,6.5vw,6rem)]
                                    font-medium leading-[1.02]
                                    tracking-[-0.045em]"
                            >

                                A closer look.

                                <span className="block italic
                                    text-copper-text">

                                    A warmer welcome.

                                </span>

                            </h2>

                        </div>

                        <p className="max-w-sm text-[15px]
                            leading-[1.85] text-plum/80
                            lg:col-span-4 lg:justify-self-end">

                            From the reception to the details
                            of our visual identity, take a closer
                            look at the actual Elysèa clinic.

                        </p>

                    </div>

                    <div className={styles.gallery}>

                        {/* Main architectural photograph */}

                        <figure className={styles.galleryPrimary}>

                            <div className={styles.primaryFrame}>

                                <Image
                                    src={CLINIC_MEDIA.receptionPortrait}
                                    alt="Portrait photograph of the clinic reception"
                                    fill
                                    sizes="(min-width:1024px) 54vw, 100vw"
                                    className={styles.galleryImage}
                                />

                                <a
                                    href={CLINIC_MEDIA.receptionPortrait}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="View full portrait reception photograph in a new tab"
                                    className={styles.expandButton}
                                >
                                    <Maximize2
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                    />
                                </a>

                            </div>

                            <figcaption className={styles.galleryCaption}>

                                <div className="flex items-start
                                    gap-4 sm:gap-6">

                                    <span className={styles.photoNumber}>
                                        01
                                    </span>

                                    <div>

                                        <h3 className="font-display
                                            text-2xl font-medium
                                            sm:text-3xl">

                                            The reception.

                                        </h3>

                                        <p className="mt-2 text-sm
                                            leading-relaxed
                                            text-plum/75">

                                            Your first introduction
                                            to Elysèa.

                                        </p>

                                    </div>

                                </div>

                            </figcaption>

                        </figure>

                        {/* Secondary architectural detail */}

                        <div className={styles.gallerySecondary}>

                            <div className={styles.galleryStatement}>

                                <Image
                                    src={CLINIC_MEDIA.brandEmblem}
                                    alt=""
                                    width={68}
                                    height={68}
                                    className="mb-6 h-[68px]
                                        w-[68px] object-contain"
                                />

                                <p className="font-display
                                    text-[clamp(2rem,3.5vw,3.4rem)]
                                    leading-[1.18]
                                    tracking-[-0.035em]">

                                    A place to begin

                                    <span className="block italic
                                        text-copper-text">

                                        your next chapter.

                                    </span>

                                </p>

                            </div>

                            <figure>

                                <div className={styles.detailFrame}>

                                    <Image
                                        src={CLINIC_MEDIA.logoWall}
                                        alt="Elysèa brand emblem displayed on the clinic wall"
                                        fill
                                        sizes="(min-width:1024px) 36vw, 100vw"
                                        className={styles.galleryImage}
                                    />

                                    <a
                                        href={CLINIC_MEDIA.logoWall}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="View full clinic logo wall photograph in a new tab"
                                        className={styles.expandButton}
                                    >
                                        <Maximize2
                                            aria-hidden="true"
                                            className="h-5 w-5"
                                        />
                                    </a>

                                </div>

                                <figcaption
                                    className={styles.galleryCaption}
                                >

                                    <div className="flex items-start
                                        gap-4 sm:gap-6">

                                        <span className={styles.photoNumber}>
                                            02
                                        </span>

                                        <div>

                                            <h3 className="font-display
                                                text-2xl font-medium
                                                sm:text-3xl">

                                                Our identity.

                                            </h3>

                                            <p className="mt-2 text-sm
                                                leading-relaxed
                                                text-plum/75">

                                                The details that
                                                make it Elysèa.

                                            </p>

                                        </div>

                                    </div>

                                </figcaption>

                            </figure>

                        </div>

                    </div>

                </div>

            </section>

            {/* 03 — Signature brand interlude */}

            <section
                aria-labelledby="identity-title"
                className={styles.identity}
            >

                <span
                    aria-hidden="true"
                    className={styles.identityWatermark}
                >
                    ELYSÈA
                </span>

                <div className={`${container} relative`}>

                    <div className="mx-auto max-w-4xl text-center">

                        <p className="text-[11px] font-semibold
                            uppercase tracking-[0.24em] text-gild">

                            The Elysèa experience

                        </p>

                        <h2
                            id="identity-title"
                            className="mt-7 font-display
                                text-[clamp(3rem,7vw,7rem)]
                                font-medium leading-[1.05]
                                tracking-[-0.045em] text-cream"
                        >

                            Care is personal.

                            <span className="block italic text-gild">

                                So is the experience.

                            </span>

                        </h2>

                        <div className="mx-auto my-8 h-px
                            w-16 bg-gild/60" />

                        <p className="mx-auto max-w-lg text-sm
                            leading-[1.9] text-cream/85
                            sm:text-[15px]">

                            Discover our approach to aesthetic care,
                            explore available treatment options
                            and meet the person behind Elysèa.

                        </p>

                        <Link
                            href="/about"
                            className="mt-8 inline-flex min-h-12
                                items-center gap-4 rounded-full
                                border border-cream/40 px-7 py-3
                                text-sm font-semibold text-cream
                                transition-colors hover:bg-cream
                                hover:text-plum"
                        >

                            Meet your doctor

                            <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                        </Link>

                    </div>

                </div>

            </section>

            {/* 04 — Visitor information */}

            <section
                id="plan-your-visit"
                aria-labelledby="visit-title"
                className="scroll-mt-28 py-16 sm:py-24 lg:py-32"
            >

                <div className={container}>

                    <div className="grid gap-12
                        lg:grid-cols-12 lg:gap-20">

                        <div className="lg:col-span-5">

                            <p className={eyebrow}>
                                Come and meet us
                            </p>

                            <h2
                                id="visit-title"
                                className="mt-6 font-display
                                    text-[clamp(3rem,6vw,5.5rem)]
                                    font-medium leading-[1.04]
                                    tracking-[-0.045em]"
                            >

                                Your visit

                                <span className="block italic
                                    text-copper-text">

                                    to Elysèa.

                                </span>

                            </h2>

                            <p className="mt-6 max-w-sm text-[15px]
                                leading-[1.85] text-plum/80">

                                Find our clinic in Zadeshwar,
                                {` ${CLINIC.city}`}. Contact us
                                before your visit to enquire
                                about consultation availability.

                            </p>

                            <a
                                href={CLINIC.mapsDirectionsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-8 inline-flex min-h-12
                                    items-center gap-4 rounded-full
                                    bg-plum px-7 py-3 text-sm
                                    font-semibold text-cream
                                    transition-colors hover:bg-ink"
                            >

                                <MapPin
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                                Get directions

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                            </a>

                        </div>

                        <div className="lg:col-span-7">

                            {/* Location */}

                            <div className={styles.visitRow}>

                                <div className={styles.visitIcon}>

                                    <MapPin
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                    />

                                </div>

                                <div>

                                    <p className={eyebrow}>
                                        Our address
                                    </p>

                                    <h3 className="mt-3 font-display
                                        text-2xl font-medium
                                        sm:text-3xl">

                                        {CLINIC.name}

                                    </h3>

                                    <address className="mt-3
                                        max-w-md text-sm not-italic
                                        leading-[1.85] text-plum/80">

                                        {CLINIC.address1}

                                        <br />

                                        {CLINIC.address2}

                                        <br />

                                        {CLINIC.country}

                                    </address>

                                </div>

                            </div>

                            {/* Opening hours */}

                            <div className={styles.visitRow}>

                                <div className={styles.visitIcon}>

                                    <Clock
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                    />

                                </div>

                                <div>

                                    <p className={eyebrow}>
                                        Visiting hours
                                    </p>

                                    <dl className="mt-4 space-y-4">

                                        {HOURS_GROUPS.map((item) => (

                                            <div
                                                key={item.label}
                                                className="flex flex-wrap
                                                    items-center
                                                    justify-between
                                                    gap-x-8 gap-y-2"
                                            >

                                                <dt className="text-sm
                                                    text-plum/80">

                                                    {item.label}

                                                </dt>

                                                <dd className="text-sm
                                                    font-semibold">

                                                    {item.time}

                                                </dd>

                                            </div>

                                        ))}

                                    </dl>

                                    <p className="mt-4 text-xs
                                        leading-relaxed text-plum/75">

                                        Timings in {CLINIC.timezoneLabel}.
                                        Please confirm availability
                                        before visiting.

                                    </p>

                                </div>

                            </div>

                            {/* Telephone */}

                            <div className={`${styles.visitRow}
                                border-b`}>

                                <div className={styles.visitIcon}>

                                    <Phone
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                    />

                                </div>

                                <div>

                                    <p className={eyebrow}>
                                        Speak with our clinic
                                    </p>

                                    <a
                                        href={CLINIC.phoneHref}
                                        className="mt-3 inline-block
                                            font-display text-3xl
                                            font-medium tracking-tight
                                            hover:text-copper-text
                                            sm:text-4xl"
                                    >

                                        {CLINIC.phone}

                                    </a>

                                    <a
                                        href={CLINIC.emailHref}
                                        className="mt-3 block
                                            break-all text-sm
                                            text-plum/80
                                            hover:text-copper-text"
                                    >

                                        {CLINIC.email}

                                    </a>

                                </div>

                            </div>

                            <Link
                                href="/contact"
                                className="mt-6 inline-flex min-h-11
                                    items-center gap-3 text-sm
                                    font-semibold text-copper-text
                                    hover:underline"
                            >

                                Explore all contact details

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

            {/* 05 — Closing editorial invitation */}

            <section
                aria-labelledby="closing-title"
                className={styles.closing}
            >

                <div className={container}>

                    <div className={styles.closingInner}>

                        <div>

                            <p className={eyebrow}>
                                Your next chapter
                            </p>

                            <h2
                                id="closing-title"
                                className="mt-5 font-display
                                    text-[clamp(2.8rem,5.5vw,5.5rem)]
                                    font-medium leading-[1.04]
                                    tracking-[-0.045em]"
                            >

                                We look forward

                                <span className="block italic
                                    text-copper-text">

                                    to welcoming you.

                                </span>

                            </h2>

                        </div>

                        <div>

                            <p className="max-w-md text-[15px]
                                leading-[1.85] text-plum/80">

                                Connect with Elysèa to enquire
                                about your visit, available
                                treatments and consultation
                                appointments.

                            </p>

                            <div className="mt-7 flex flex-wrap
                                gap-3">

                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex min-h-12
                                        items-center gap-3
                                        rounded-full bg-plum
                                        px-6 py-3 text-sm
                                        font-semibold text-cream
                                        hover:bg-ink"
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
                                        items-center gap-3
                                        rounded-full border
                                        border-plum/25 px-6 py-3
                                        text-sm font-semibold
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

                </div>

            </section>

        </div>
    );
}
