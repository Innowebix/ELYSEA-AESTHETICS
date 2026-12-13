"use client";

import Link from "next/link";
import {
    ArrowDownRight,
    ArrowUpRight,
    MapPin,
    MessageCircle,
    Star,
} from "lucide-react";
import { motion } from "framer-motion";

import { CLINIC, createWhatsAppUrl } from "@/lib/clinic";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { EASE_OUT, Magnetic, SplitText } from "@/components/motion";
import { Sparkle } from "@/components/primitives";

const WHATSAPP_URL = createWhatsAppUrl();

export default function Hero() {
    const reduced = useReducedMotion();

    return (
        <section
            id="home"
            className="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-[clamp(9rem,28svh,16rem)] sm:pb-20 lg:items-center lg:pb-24 lg:pt-28"
        >
            {/* Atmospheric depth */}
            {!reduced && (
                <>
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute -left-32 top-20 h-[28rem] w-[28rem] rounded-full bg-petal/25 blur-[100px]"
                        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
                        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute right-[5%] top-[15%] h-80 w-80 rounded-full bg-gild/15 blur-[90px]"
                        animate={{ x: [0, -25, 0], y: [0, 18, 0] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    />
                    <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-[10%] left-[30%] h-64 w-64 rounded-full bg-rose/10 blur-[80px]"
                        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
                        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    />
                </>
            )}

            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-12 xl:px-16">
                <div className="max-w-[780px]">

                    {/* Eyebrow */}
                    <motion.div
                        initial={reduced ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 }}
                        className="mb-7 flex items-center gap-3"
                    >
                        <span aria-hidden="true" className="h-px w-10 bg-copper" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-copper-text sm:text-[11px]">
                            {CLINIC.name} · {CLINIC.city}
                        </span>
                        <Sparkle className="h-3 w-3 text-gild" />
                    </motion.div>

                    {/* Cinematic headline */}
                    <h1 className="font-display text-[clamp(3.2rem,7.2vw,6.8rem)] font-medium leading-[0.98] tracking-[-0.05em] text-plum">
                        {reduced ? (
                            <>
                                Aesthetic care,
                                <span className="mt-1 block italic text-copper-text">
                                    centred on you.
                                </span>
                            </>
                        ) : (
                            <>
                                <SplitText
                                    text="Aesthetic care,"
                                    immediate
                                    stagger={0.048}
                                    delay={0.2}
                                />
                                <span className="mt-1 block italic text-copper-text">
                                    <SplitText
                                        text="centred on you."
                                        immediate
                                        stagger={0.045}
                                        delay={0.65}
                                    />
                                </span>
                            </>
                        )}
                    </h1>

                    {/* Supporting line */}
                    <motion.p
                        initial={reduced ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.95 }}
                        className="mt-7 max-w-lg text-[15px] leading-[1.85] text-plum/75 sm:mt-8 sm:text-base"
                    >
                        Personalised skin, hair and aesthetic care in Bharuch.
                        Medical facials, laser, cosmetic procedures and clinical
                        treatments — guided by experience.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={reduced ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, ease: EASE_OUT, delay: 1.15 }}
                        className="mt-9 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center"
                    >
                        <Magnetic strength={0.16}>
                            <motion.a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileTap={reduced ? undefined : { scale: 0.97 }}
                                className="group relative inline-flex min-h-[54px] items-center justify-center gap-3 overflow-hidden rounded-full bg-plum px-8 py-4 text-sm font-semibold text-cream shadow-[0_18px_44px_-16px_rgba(58,36,48,0.55)] transition-colors duration-300 hover:bg-copper-text"
                            >
                                {!reduced && (
                                    <span
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                                    />
                                )}
                                <MessageCircle aria-hidden="true" className="relative h-4 w-4" />
                                <span className="relative">Enquire on WhatsApp</span>
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="relative h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                                />
                            </motion.a>
                        </Magnetic>

                        <Link
                            href="/treatments"
                            className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border border-plum/20 bg-white/30 px-8 py-4 text-sm font-semibold text-plum backdrop-blur-sm transition-all duration-300 hover:border-copper-text hover:bg-cream/80 hover:text-copper-text"
                        >
                            Explore treatments
                            <ArrowDownRight
                                aria-hidden="true"
                                className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:translate-y-0.5"
                            />
                        </Link>
                    </motion.div>

                    {/* Minimal trust strip */}
                    <motion.div
                        initial={reduced ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, ease: EASE_OUT, delay: 1.35 }}
                        className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-sand/70 pt-7 sm:mt-14"
                    >
                        <a
                            href={CLINIC.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2.5"
                            aria-label={`Google rating ${CLINIC.rating} out of 5`}
                        >
                            <span aria-hidden="true" className="flex gap-0.5 text-gild-text">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <Star key={s} className="h-3.5 w-3.5 fill-current" />
                                ))}
                            </span>
                            <span className="text-sm font-bold text-plum">
                                {CLINIC.rating.toFixed(1)}
                            </span>
                            <span className="text-xs text-plum/60">
                                · {CLINIC.googleReviewCount} reviews
                            </span>
                        </a>

                        <span aria-hidden="true" className="hidden h-4 w-px bg-sand sm:block" />

                        <div className="flex items-center gap-2 text-sm text-plum/80">
                            <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-copper-text" />
                            <span className="font-medium text-plum">{CLINIC.city}</span>
                            <span className="text-plum/55">· Gujarat</span>
                        </div>

                        <span aria-hidden="true" className="hidden h-4 w-px bg-sand md:block" />

                        <p className="hidden text-sm text-plum/80 md:block">
                            <span className="font-semibold text-plum">
                                {CLINIC.doctor.experienceYears}+ years
                            </span>
                            <span className="text-plum/55"> clinical experience</span>
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Scroll cue — cinematic */}
            {!reduced && (
                <motion.div
                    className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center lg:bottom-7"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.8, duration: 1 }}
                    aria-hidden="true"
                >
                    <div className="flex flex-col items-center gap-2.5">
                        <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-plum/40">
                            Scroll
                        </span>
                        <motion.span
                            className="h-10 w-px origin-top bg-gradient-to-b from-copper/80 via-copper/40 to-transparent"
                            animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.35, 1, 0.35] }}
                            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </div>
                </motion.div>
            )}
        </section>
    );
}
