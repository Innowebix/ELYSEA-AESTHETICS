"use client";

import Link from "next/link";

import {
    ArrowDownRight,
    ArrowUpRight,
    MapPin,
    Star,
} from "lucide-react";

import { motion } from "framer-motion";

import { CLINIC, createWhatsAppUrl } from "@/lib/clinic";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const WHATSAPP_URL = createWhatsAppUrl();

export default function Hero() {
    const reduced = useReducedMotion();

    return (
        <section
            id="home"
            className="relative flex min-h-[100svh] items-center pb-16 pt-[clamp(12rem,34svh,20rem)] sm:pb-20 lg:pb-16 lg:pt-32"
        >
            

            <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-16">

                <div className="relative max-w-[680px] lg:max-w-[54%]">

                    {/* Editorial introduction */}

                    <div className="relative z-10 min-w-0">

                        <div className="mb-7 flex items-center gap-3">

                            <span
                                aria-hidden="true"
                                className="h-px w-9 shrink-0 bg-copper"
                            />

                            <span className="text-[10px] font-bold uppercase tracking-[0.23em] text-copper-text sm:text-[11px]">
                                {CLINIC.name} · {CLINIC.city}
                            </span>
                        </div>

                        <h1 className="max-w-[700px] font-display text-[clamp(2.8rem,4.5vw,5.2rem)] font-medium leading-[1.02] tracking-[-0.045em] text-plum">

                            Aesthetic care,

                            <span className="mt-1 block italic text-copper-text">
                                centred on you.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-[15px] leading-[1.9] text-plum/80 sm:text-base">

                            Discover personalised skin, hair and
                            aesthetic care at Elysèa. Explore our
                            range of skin treatments, cosmetic
                            procedures, medical facials, hair care,
                            laser treatments and minor procedures.

                        </p>

                        {/* Primary actions */}

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">

                            <motion.a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileTap={
                                    reduced
                                        ? undefined
                                        : { scale: 0.97 }
                                }
                                transition={{
                                    type: "spring",
                                    stiffness: 350,
                                    damping: 24,
                                }}
                                className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full bg-plum px-7 py-4 text-sm font-semibold text-cream shadow-[0_14px_35px_-15px_rgba(58,36,48,0.55)] transition-colors duration-300 hover:bg-copper-text"
                            >
                                Enquire on WhatsApp

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1"
                                />
                            </motion.a>

                            <Link
                                href="/treatments"
                                className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border border-plum/25 px-7 py-4 text-sm font-semibold text-plum transition-colors duration-300 hover:border-copper-text hover:bg-cream hover:text-copper-text"
                            >
                                Explore treatments

                                <ArrowDownRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-1 motion-safe:group-hover:translate-y-1"
                                />
                            </Link>
                        </div>

                        {/* Clinic credibility */}

                        <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-5 border-t border-sand pt-6">

                            <div>
                                <a
                                    href={CLINIC.mapsUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-sm"
                                    aria-label={`Read ${CLINIC.name}'s Google reviews, rated ${CLINIC.rating} out of 5`}
                                >
                                    <span
                                        aria-hidden="true"
                                        className="flex items-center gap-0.5 text-gild-text"
                                    >
                                        {[1, 2, 3, 4, 5].map(
                                            (star) => (
                                                <Star
                                                    key={star}
                                                    className="h-3.5 w-3.5 fill-current"
                                                />
                                            )
                                        )}
                                    </span>

                                    <span className="text-sm font-bold text-plum">
                                        {CLINIC.rating.toFixed(1)}/5
                                    </span>
                                </a>

                                <p className="mt-1 text-xs text-plum/80">
                                    Google rating ·{" "}
                                    {CLINIC.googleReviewCount} reviews
                                </p>
                            </div>

                            <span
                                aria-hidden="true"
                                className="hidden h-9 w-px bg-sand sm:block"
                            />

                            <div className="flex items-center gap-2.5">

                                <MapPin
                                    aria-hidden="true"
                                    className="h-4 w-4 text-copper-text"
                                />

                                <div>
                                    <p className="text-sm font-semibold text-plum">
                                        {CLINIC.city}
                                    </p>

                                    <p className="mt-0.5 text-xs text-plum/80">
                                        {CLINIC.region}, {CLINIC.country}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    

                    

                </div>
            </div>
        </section>
    );
}
