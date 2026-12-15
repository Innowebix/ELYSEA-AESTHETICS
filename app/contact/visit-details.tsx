"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";

import {
    ArrowUpRight,
    MapPin,
    Navigation,
} from "lucide-react";

import {
    CLINIC,
    HOURS,
    getClinicWeekday,
} from "@/lib/clinic";

import { CLINIC_MEDIA } from "@/lib/clinic-media";

import styles from "./contact.module.css";

function subscribeToWeekday(callback: () => void) {
    const timer = window.setInterval(callback, 60_000);

    document.addEventListener("visibilitychange", callback);

    return () => {
        window.clearInterval(timer);
        document.removeEventListener("visibilitychange", callback);
    };
}

function getServerWeekday() {
    return "";
}

const container =
    "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";

const eyebrow =
    "text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-text";

export default function VisitDetails() {

    const [mapLoaded, setMapLoaded] = useState(false);

    const today = useSyncExternalStore(
        subscribeToWeekday,
        getClinicWeekday,
        getServerWeekday
    );

    return (
        <section
            id="visit"
            aria-labelledby="visit-title"
            className="scroll-mt-28 py-16 sm:py-24 lg:py-32"
        >

            <div className={container}>

                <div className="mb-12 grid items-end gap-6
                    lg:grid-cols-12">

                    <div className="lg:col-span-8">

                        <p className={eyebrow}>
                            Come and meet us
                        </p>

                        <h2
                            id="visit-title"
                            className="mt-5 font-display
                                text-[clamp(3rem,6vw,5.8rem)]
                                font-medium leading-[1.04]
                                tracking-[-0.045em]"
                        >

                            Find your way

                            <span className="block italic
                                text-copper-text">

                                to Elysèa.

                            </span>

                        </h2>

                    </div>

                    <p className="max-w-sm text-[15px]
                        leading-[1.85] text-plum/80
                        lg:col-span-4 lg:justify-self-end">

                        Visit our clinic in {CLINIC.cityRegion}.
                        Contact us before travelling to
                        enquire about appointment availability.

                    </p>

                </div>

                <div className={styles.visitComposition}>

                    {/* Privacy-conscious interactive map */}

                    <div className={styles.mapColumn}>

                        <div className={styles.mapFrame}>

                            {mapLoaded ? (

                                <iframe
                                    title="Elysèa Aesthetic Clinic on Google Maps"
                                    src={CLINIC.mapsEmbedUrl}
                                    width="100%"
                                    height="100%"
                                    loading="lazy"
                                    allowFullScreen
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    className="absolute inset-0
                                        h-full w-full border-0"
                                />

                            ) : (

                                <>

                                    <Image
                                        src={CLINIC_MEDIA.receptionWide}
                                        alt=""
                                        fill
                                        sizes="(min-width:1024px) 55vw, 100vw"
                                        className={styles.mapPlaceholderImage}
                                    />

                                    <div className={styles.mapLighting} />

                                    <div className={styles.mapInvitation}>

                                        <span className={styles.mapPin}>

                                            <MapPin
                                                aria-hidden="true"
                                                className="h-7 w-7"
                                            />

                                        </span>

                                        <p className="mt-6 font-display
                                            text-3xl leading-tight sm:text-4xl">

                                            Find us in {CLINIC.city}.

                                        </p>

                                        <p className="mx-auto mt-4
                                            max-w-xs text-sm
                                            leading-relaxed text-cream/90">

                                            Loading the interactive map
                                            connects your browser to
                                            Google Maps.

                                        </p>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setMapLoaded(true)
                                            }
                                            className="mt-7 inline-flex
                                                min-h-12 items-center
                                                gap-3 rounded-full
                                                bg-cream px-6 py-3
                                                text-sm font-semibold
                                                text-plum
                                                hover:bg-sand"
                                        >

                                            <Navigation
                                                aria-hidden="true"
                                                className="h-4 w-4"
                                            />

                                            Load interactive map

                                        </button>

                                    </div>

                                </>

                            )}

                        </div>

                        <div className={styles.mapFooter}>

                            <div>

                                <p className="font-display text-xl
                                    font-medium sm:text-2xl">

                                    {CLINIC.name}

                                </p>

                                <p className="mt-1 text-xs text-plum/75">

                                    {CLINIC.cityRegion}

                                </p>

                            </div>

                            <a
                                href={CLINIC.mapsDirectionsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12
                                    items-center gap-3 rounded-full
                                    border border-plum/25 px-5 py-3
                                    text-sm font-semibold
                                    transition-colors
                                    hover:bg-plum hover:text-cream"
                            >

                                Get directions

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                            </a>

                        </div>

                    </div>

                    {/* Visitor information */}

                    <div className={styles.visitInformation}>

                        <p className={eyebrow}>
                            Our address
                        </p>

                        <h3 className="mt-4 font-display
                            text-3xl font-medium tracking-tight
                            sm:text-4xl">

                            Visit Elysèa.

                        </h3>

                        <address className="mt-4 text-sm not-italic
                            leading-[1.9] text-plum/80">

                            {CLINIC.address1}

                            <br />

                            {CLINIC.address2}

                            <br />

                            {CLINIC.country}

                        </address>

                        <a
                            href={CLINIC.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex min-h-11
                                items-center gap-2 text-sm
                                font-semibold text-copper-text"
                        >

                            Open in Google Maps

                            <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                        </a>

                        <div className="my-7 h-px bg-plum/15" />

                        <div className="flex flex-wrap items-center
                            justify-between gap-3">

                            <h3 className="font-display text-2xl
                                font-medium sm:text-3xl">

                                Visiting hours

                            </h3>

                            <span className="text-xs text-plum/75">

                                {CLINIC.timezoneLabel}

                            </span>

                        </div>

                        <dl className="mt-5 space-y-1">

                            {HOURS.map((row) => {

                                const isToday = today === row.label;

                                return (
                                    <div
                                        key={row.label}
                                        className={`${styles.hoursRow}
                                            ${
                                                isToday
                                                    ? styles.todayRow
                                                    : ""
                                            }`}
                                    >

                                        <dt className="flex flex-wrap
                                            items-center gap-2">

                                            {row.label}

                                            {isToday && (
                                                <span className="text-[10px]
                                                    font-semibold
                                                    text-copper-text">
                                                    Today
                                                </span>
                                            )}

                                        </dt>

                                        <dd className="text-right
                                            font-semibold">

                                            {row.time}

                                        </dd>

                                    </div>
                                );
                            })}

                        </dl>

                        <p className="mt-5 text-xs
                            leading-relaxed text-plum/75">

                            Please confirm consultation
                            availability with the clinic
                            before your visit.

                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
}
