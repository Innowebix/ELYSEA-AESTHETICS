"use client";

import { useEffect, useId, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { CLINIC } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";

const APERTURE =
    "M 0.12 0.22 C 0.30 -0.04 0.70 -0.04 0.88 0.22 L 0.88 1 H 0.12 Z";

const EXPANDED =
    "M 0 0 C 0.33 0 0.67 0 1 0 L 1 1 H 0 Z";

export default function DoctorEditorial() {
    const section = useRef<HTMLElement>(null);
    const stage = useRef<HTMLDivElement>(null);
    const aperture = useRef<SVGPathElement>(null);

    const maskId = `doctor-aperture-${useId()}`;
    const headingId = useId();

    const doctor = CLINIC.doctor;

    useEffect(() => {
        const root = section.current;
        const artwork = stage.current;
        const mask = aperture.current;

        if (!root || !artwork || !mask) return;

        gsap.registerPlugin(ScrollTrigger);

        const media = gsap.matchMedia(root);

        media.add(
            "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
            () => {
                const timeline = gsap.timeline({
                    defaults: {
                        ease: "none",
                    },
                    scrollTrigger: {
                        trigger: artwork,
                        start: "top 92%",
                        end: "center 48%",
                        scrub: 0.8,
                        invalidateOnRefresh: true,
                    },
                });

                // Organic photographic aperture.

                timeline.fromTo(
                    mask,
                    {
                        attr: { d: APERTURE },
                    },
                    {
                        attr: { d: EXPANDED },
                        duration: 1,
                    },
                    0
                );

                // The photograph settles into its
                // final editorial composition.

                timeline.fromTo(
                    "[data-doctor-camera]",
                    {
                        scale: 1.09,
                    },
                    {
                        scale: 1,
                        duration: 1,
                    },
                    0
                );

                // Oversized editorial typography
                // moves independently of the image.

                timeline.fromTo(
                    "[data-doctor-wordmark]",
                    {
                        xPercent: -5,
                        scale: 1.06,
                    },
                    {
                        xPercent: 0,
                        scale: 1,
                        duration: 1,
                    },
                    0
                );

                // Draw the architectural fine lines.

                timeline.fromTo(
                    "[data-doctor-contour]",
                    {
                        attr: {
                            "stroke-dashoffset": 1,
                        },
                    },
                    {
                        attr: {
                            "stroke-dashoffset": 0,
                        },
                        duration: 0.75,
                        stagger: 0.05,
                    },
                    0.15
                );
            }
        );

        return () => media.revert();
    }, []);

    return (
        <section
            ref={section}
            aria-labelledby={headingId}
            className="relative isolate overflow-hidden bg-cream px-5 pb-16 pt-14 sm:px-10 sm:pb-20 sm:pt-16 lg:px-16"
        >
            {/* Editorial paper atmosphere */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,#E7DAC8_0%,transparent_65%)] opacity-40"
            />

            {/* Responsive SVG photographic aperture */}

            <svg
                width="0"
                height="0"
                aria-hidden="true"
                focusable="false"
                className="absolute"
            >
                <defs>
                    <clipPath
                        id={maskId}
                        clipPathUnits="objectBoundingBox"
                    >
                        <path
                            ref={aperture}
                            d={EXPANDED}
                        />
                    </clipPath>
                </defs>
            </svg>

            <div className="mx-auto max-w-[1560px]">

                {/* Magazine-style chapter header */}

                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-copper/25 pb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-copper-text">

                    <span>The Elysèa story</span>

                    <span>02 / Meet your doctor</span>

                </div>

                {/* Central editorial statement */}

                <header className="mx-auto max-w-5xl py-9 text-center sm:py-12">

                    <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-copper-text sm:text-xs">
                        Care begins with
                    </p>

                    <h2
                        id={headingId}
                        className="mt-3 font-display text-[clamp(2.7rem,5.8vw,5.5rem)] font-medium italic leading-[1.08] tracking-[-0.04em] text-copper-text"
                    >
                        Understanding.
                    </h2>

                </header>

                {/* Single editorial photographic canvas */}

                <div
                    ref={stage}
                    className="relative isolate flex items-center justify-center"
                >
                    {/* Oversized typography behind portrait */}

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 select-none overflow-hidden text-center"
                    >
                        <span
                            data-doctor-wordmark
                            className="block whitespace-nowrap font-display text-[clamp(5.5rem,17vw,19rem)] font-medium leading-none tracking-[-0.065em] text-plum/[0.09]"
                        >
                            ELYSÈA
                        </span>
                    </div>

                    {/* Precision SVG architectural lines */}

                    <svg
                        viewBox="0 0 1440 600"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                        focusable="false"
                        className="pointer-events-none absolute inset-0 -z-10 hidden h-full w-full md:block"
                    >
                        <g
                            fill="none"
                            stroke="#B4643C"
                            strokeOpacity="0.45"
                            strokeWidth="1"
                        >
                            <path
                                data-doctor-contour
                                pathLength={1}
                                strokeDasharray="1"
                                strokeDashoffset="0"
                                vectorEffect="non-scaling-stroke"
                                d="M 0 230 H 345 C 420 230 410 100 505 72"
                            />

                            <path
                                data-doctor-contour
                                pathLength={1}
                                strokeDasharray="1"
                                strokeDashoffset="0"
                                vectorEffect="non-scaling-stroke"
                                d="M 1440 230 H 1095 C 1020 230 1030 100 935 72"
                            />

                            <path
                                data-doctor-contour
                                pathLength={1}
                                strokeDasharray="1"
                                strokeDashoffset="0"
                                vectorEffect="non-scaling-stroke"
                                d="M 0 370 H 345 C 420 370 410 500 505 528"
                            />

                            <path
                                data-doctor-contour
                                pathLength={1}
                                strokeDasharray="1"
                                strokeDashoffset="0"
                                vectorEffect="non-scaling-stroke"
                                d="M 1440 370 H 1095 C 1020 370 1030 500 935 528"
                            />
                        </g>
                    </svg>

                    {/* Authentic portrait — no card treatment */}

                    <figure className="relative z-10 w-[min(82vw,390px)] sm:w-[min(62vw,440px)] lg:w-[min(33vw,440px)]">

                        <div
                            className="relative aspect-[4/5] overflow-hidden bg-sand"
                            style={{
                                clipPath: `url(#${maskId})`,
                            }}
                        >
                            <div
                                data-doctor-camera
                                className="absolute inset-0"
                            >
                                <Image
                                    src={CLINIC_MEDIA.doctorPortrait}
                                    alt={doctor.name}
                                    fill
                                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 62vw, 82vw"
                                    className="object-cover object-top"
                                />
                            </div>
                        </div>

                        {/* Small editorial image index */}

                        <figcaption className="mt-3 flex items-center justify-between gap-2 text-[10px] font-medium uppercase tracking-[0.15em] text-plum/80">

                            <span>Portrait / 01</span>

                            <span>{doctor.qualifications}</span>

                        </figcaption>
                    </figure>

                    {/* Marginal editorial annotations */}

                    <div
                        aria-hidden="true"
                        className="absolute left-0 top-[43%] hidden max-w-[160px] text-[10px] font-semibold uppercase leading-[1.9] tracking-[0.2em] text-copper-text lg:block"
                    >
                        Personalised
                        <br />
                        aesthetic care
                    </div>

                    <div
                        aria-hidden="true"
                        className="absolute right-0 top-[43%] hidden text-right text-[10px] font-semibold uppercase leading-[1.9] tracking-[0.2em] text-copper-text lg:block"
                    >
                        {CLINIC.city}
                        <br />
                        {CLINIC.region}, {CLINIC.country}
                    </div>

                </div>

                {/* The physician's name becomes the headline */}

                <div className="relative mx-auto mt-8 text-center">

                    <h3 className="font-display text-[clamp(2.5rem,6.4vw,6.3rem)] font-medium leading-[1.05] tracking-[-0.05em] text-plum">
                        {doctor.name}
                    </h3>

                    <p className="mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-copper-text sm:text-sm">
                        {doctor.designation}
                    </p>

                </div>

                {/* Full-width editorial credentials strip */}

                <div className="mt-9 flex flex-col items-center justify-between gap-5 border-y border-copper/20 py-6 text-center sm:flex-row sm:flex-wrap lg:gap-8">

                    <p className="text-sm leading-relaxed text-plum/80">
                        {doctor.experience}
                    </p>

                    <span
                        aria-hidden="true"
                        className="hidden h-5 w-px bg-copper/25 lg:block"
                    />

                    <p className="text-sm leading-relaxed text-plum/80">
                        {doctor.additionalDesignations}
                    </p>

                    <span
                        aria-hidden="true"
                        className="hidden h-5 w-px bg-copper/25 lg:block"
                    />

                    <p className="text-sm leading-relaxed text-plum/80">
                        Registration: {doctor.registrationNumber}
                    </p>

                </div>

                {/* Editorial text links, rather than another
                    pair of conventional rounded buttons */}

                <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-2">

                    <Link
                        href="/about"
                        className="group inline-flex min-h-12 items-center gap-3 border-b border-copper/50 text-sm font-semibold text-plum transition-colors hover:border-plum hover:text-copper-text"
                    >
                        Discover your doctor

                        <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                        />
                    </Link>

                    <Link
                        href="/contact"
                        className="inline-flex min-h-12 items-center gap-3 border-b border-plum/20 text-sm font-semibold text-plum transition-colors hover:border-copper-text hover:text-copper-text"
                    >
                        Connect with our clinic

                        <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4"
                        />
                    </Link>

                </div>
            </div>
        </section>
    );
}
