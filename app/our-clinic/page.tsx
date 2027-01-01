import EnquiryBand from "@/components/enquiry-band";
import { Flutes } from "@/components/flutes";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowDown,
    ArrowUpRight,
    Clock,
    MapPin,
    Maximize2,
    Phone,
} from "lucide-react";

import JsonLd from "@/components/json-ld";

import {
    CLINIC,
    HOURS_GROUPS,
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
    "text-sm font-semibold text-wine";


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
                            className="hover:text-wine"
                        >
                            Home
                        </Link>

                        <span aria-hidden="true">/</span>

                        <span aria-current="page">
                            Our Clinic
                        </span>

                    </nav>

                    <div className={styles.coverStage}>

                        {/* Unobstructed architectural photograph */}

                        <figure className={styles.coverPhoto}>

                            <Flutes
                                src={CLINIC_MEDIA.receptionWide}
                                alt="Wide view of the reception at Elysèa Aesthetic Clinic"
                                sizes="(min-width:1440px) 1312px, 100vw"
                                ribs={12}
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

                                <h1 className={styles.heroTitle}>
                                    Inside the clinic
                                </h1>

                                <p className={styles.heroDescription}>

                                    See where you&apos;ll check in, then plan
                                    your visit to Zadeshwar,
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

                                        See the photos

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
                                            font-semibold text-wine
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

                            <h2
                                id="gallery-title"
                                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                            >
                                The reception, up close
                            </h2>

                        </div>

                        <p className="max-w-sm text-[15px]
                            leading-[1.85] text-plum/80
                            lg:col-span-4 lg:justify-self-end">

                            These photographs show the actual clinic.
                            Open any of them to view it full size.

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

                                    <div>

                                        <h3 className="font-display
                                            text-2xl font-medium
                                            sm:text-3xl">

                                            Reception desk

                                        </h3>

                                        <p className="mt-2 text-sm
                                            leading-relaxed
                                            text-plum/75">

                                            Check in here when you arrive.

                                        </p>

                                    </div>

                                </div>

                            </figcaption>

                        </figure>

                        {/* Secondary architectural detail */}

                        <div className={styles.gallerySecondary}>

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

                                        <div>

                                            <h3 className="font-display
                                                text-2xl font-medium
                                                sm:text-3xl">

                                                The emblem wall

                                            </h3>

                                            <p className="mt-2 text-sm
                                                leading-relaxed
                                                text-plum/75">

                                                A face, a sprig and a butterfly on ribbed white panels.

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

                            <h2
                                id="visit-title"
                                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                            >
                                Plan your visit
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
                                            hover:text-wine
                                            sm:text-4xl"
                                    >

                                        {CLINIC.phone}

                                    </a>

                                    <a
                                        href={CLINIC.emailHref}
                                        className="mt-3 block
                                            break-all text-sm
                                            text-plum/80
                                            hover:text-wine"
                                    >

                                        {CLINIC.email}

                                    </a>

                                </div>

                            </div>

                            <Link
                                href="/contact"
                                className="mt-6 inline-flex min-h-11
                                    items-center gap-3 text-sm
                                    font-semibold text-wine
                                    hover:underline"
                            >

                                See all contact details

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

            <EnquiryBand />

        </div>
    );
}
