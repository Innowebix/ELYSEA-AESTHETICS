"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

import { CLINIC, createWhatsAppUrl } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { EASE_OUT } from "@/components/motion";

const WHATSAPP_URL = createWhatsAppUrl(
    `Hello ${CLINIC.name}, I would like to speak with ${CLINIC.doctor.name} about a consultation.`
);

export default function DoctorEditorial() {
    const reduced = useReducedMotion();
    const doctor = CLINIC.doctor;
    const section = useRef<HTMLElement>(null);
    const image = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (reduced || !section.current || !image.current) return;
        gsap.registerPlugin(ScrollTrigger);
        const ctx = gsap.context(() => {
            gsap.fromTo(
                image.current,
                { scale: 1.06 },
                {
                    scale: 1,
                    ease: "none",
                    scrollTrigger: {
                        trigger: section.current,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true,
                    },
                }
            );
        }, section);
        return () => ctx.revert();
    }, [reduced]);

    return (
        <section
            ref={section}
            id="story"
            aria-labelledby="doctor-heading"
            className="relative overflow-hidden bg-cream"
        >
            <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-14 sm:px-10 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-20">
                {/* Left — story */}
                <div className="relative flex flex-col justify-center lg:col-span-6 xl:col-span-6">
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 left-0 z-0 select-none font-display text-[clamp(3.5rem,8vw,6.5rem)] font-medium leading-none tracking-[-0.05em] text-plum/[0.055]"
                    >
                        ELYSÈA
                    </span>

<div className="relative z-10">
                        <motion.div
                            initial={reduced ? false : { opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, ease: EASE_OUT }}
                            className="flex items-center gap-3"
                        >
                            <span className="h-px w-8 bg-copper" />
                            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-copper-text">
                                Meet your doctor
                            </p>
                        </motion.div>

                        <motion.h2
                            id="doctor-heading"
                            initial={reduced ? false : { opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.05, ease: EASE_OUT }}
                            className="mt-5 font-display text-[clamp(2.5rem,4.8vw,4rem)] font-medium leading-[1.05] tracking-[-0.04em] text-plum"
                        >
                            {doctor.name}
                        </motion.h2>

                        <motion.p
                            initial={reduced ? false : { opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
                            className="mt-3 text-sm font-semibold uppercase tracking-[0.14em] text-copper-text"
                        >
                            {doctor.designation}
                        </motion.p>

                        <motion.blockquote
                            initial={reduced ? false : { opacity: 0, y: 14 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.65, delay: 0.14, ease: EASE_OUT }}
                            className="mt-8 border-l-2 border-copper/40 pl-5"
                        >
                            <p className="font-display text-xl leading-snug text-plum sm:text-2xl">
                                “Every visit begins with a conversation —
                                not a catalogue.”
                            </p>
                        </motion.blockquote>

                        <motion.p
                            initial={reduced ? false : { opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT }}
                            className="mt-6 max-w-md text-[15px] leading-[1.85] text-plum/75"
                        >
                            With {doctor.experienceYears}+ years in medicine,{" "}
                            {doctor.name} leads Elysèa so aesthetic care feels
                            informed, calm and personal.
                        </motion.p>

                        {/* Credential chips */}
                        <motion.ul
                            initial={reduced ? false : { opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT }}
                            className="mt-8 flex flex-wrap gap-2"
                        >
                            {[
                                doctor.qualifications,
                                doctor.additionalDesignations,
                                `Reg. ${doctor.registrationNumber}`,
                                `${doctor.experienceYears}+ years`,
                            ].map((label) => (
                                <li
                                    key={label}
                                    className="rounded-full border border-plum/10 bg-porcelain/80 px-3 py-1.5 text-[11px] font-medium text-plum/70"
                                >
                                    {label}
                                </li>
                            ))}
                        </motion.ul>

                        <motion.div
                            initial={reduced ? false : { opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.55, delay: 0.26, ease: EASE_OUT }}
                            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
                        >
                            <Link
                                href="/about"
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-ink"
                            >
                                Read the full story
                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                                />
                            </Link>
                            <a
                                href={WHATSAPP_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-plum/20 px-6 py-3 text-sm font-semibold text-plum transition-colors hover:border-copper-text hover:text-copper-text"
                            >
                                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                                Enquire with the clinic
                            </a>
                        </motion.div>
                    </div>
                </div>

                {/* Right — contained portrait + watermark */}
                <div className="relative lg:col-span-6">
<div className="relative z-10 mx-auto w-full max-w-md overflow-hidden rounded-[1.75rem] bg-sand shadow-[0_28px_60px_-36px_rgba(58,36,48,0.35)] lg:ml-auto lg:max-w-lg">
                        <div className="relative aspect-[4/5] overflow-hidden">
                            <div ref={image} className="absolute inset-0 will-change-transform">
                                <Image
                                    src={CLINIC_MEDIA.doctorPortrait}
                                    alt={doctor.name}
                                    fill
                                    priority
                                    sizes="(min-width:1024px) 28vw, 90vw"
                                    className="object-cover object-[center_18%]"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
