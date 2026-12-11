"use client";

import {
    useEffect,
    useId,
    useRef,
    type ReactNode,
} from "react";

import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { CLINIC_MEDIA } from "@/lib/clinic-media";

const FULL =
    "M 0 0 H 1 V 1 C 0.67 1 0.33 1 0 1 Z";

const CURVE =
    "M 0 0 H 1 V 0.47 C 0.67 0.25 0.33 0.69 0 0.47 Z";

const EMPTY =
    "M 0 0 H 1 V 0 C 0.67 0 0.33 0 0 0 Z";

export default function HeroStory({
    hero,
    doctor,
}: {
    hero: ReactNode;
    doctor: ReactNode;
}) {
    const root = useRef<HTMLDivElement>(null);
    const doctorScene = useRef<HTMLDivElement>(null);
    const mask = useRef<SVGPathElement>(null);
    const camera = useRef<HTMLDivElement>(null);

    const clipId = `hero-story-${useId()}`;

    useEffect(() => {
        if (
            !root.current ||
            !doctorScene.current ||
            !mask.current ||
            !camera.current
        ) {
            return;
        }

        gsap.registerPlugin(ScrollTrigger);

        const scene = root.current;
        const doctorElement = doctorScene.current;
        const maskElement = mask.current;
        const cameraElement = camera.current;

        const media = gsap.matchMedia(scene);

        // Continuous photographic movement.

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                gsap.to(cameraElement, {
                    scale: 1.055,
                    duration: 14,
                    repeat: -1,
                    yoyo: true,
                    ease: "sine.inOut",
                });
            }
        );

        // Desktop scroll-driven SVG morph.

        media.add(
            "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
            () => {
                const transition = gsap.timeline({
                    defaults: {
                        ease: "none",
                    },
                    scrollTrigger: {
                        trigger: doctorElement,
                        start: "top bottom",
                        end: "top top",
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                });

                transition
                    .to(maskElement, {
                        attr: {
                            d: CURVE,
                        },
                        duration: 0.5,
                    })
                    .to(maskElement, {
                        attr: {
                            d: EMPTY,
                        },
                        duration: 0.5,
                    });
            }
        );

        return () => {
            media.revert();
        };
    }, []);

    return (
        <div
            ref={root}
            className="relative isolate bg-porcelain"
        >
            {/* SVG geometric mask */}

            <svg
                width="0"
                height="0"
                aria-hidden="true"
                focusable="false"
                className="absolute"
            >
                <defs>
                    <clipPath
                        id={clipId}
                        clipPathUnits="objectBoundingBox"
                    >
                        <path
                            ref={mask}
                            d={FULL}
                        />
                    </clipPath>
                </defs>
            </svg>

            {/* Persistent photographic backdrop */}

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[100svh] lg:motion-safe:sticky lg:motion-safe:-mb-[100svh]"
                style={{
                    clipPath: `url(#${clipId})`,
                }}
            >
                <div className="absolute inset-0 overflow-hidden">

                    <div
                        ref={camera}
                        className="absolute inset-0"
                    >
                        <Image
                            src={CLINIC_MEDIA.receptionWide}
                            alt=""
                            fill
                            preload
                            sizes="100vw"
                            className="object-cover object-[65%_center]"
                        />
                    </div>

                    {/* Desktop editorial lighting */}

                    <div
                        className="absolute inset-0 hidden lg:block"
                        style={{
                            background:
                                "linear-gradient(90deg, " +
                                "#F6EFE7 0%, " +
                                "rgba(246,239,231,0.98) 20%, " +
                                "rgba(246,239,231,0.93) 38%, " +
                                "rgba(246,239,231,0.78) 48%, " +
                                "rgba(246,239,231,0.20) 66%, " +
                                "transparent 85%)",
                        }}
                    />

                    {/* Mobile photographic fade */}

                    <div
                        className="absolute inset-0 lg:hidden"
                        style={{
                            background:
                                "linear-gradient(180deg, " +
                                "rgba(246,239,231,0.20) 0%, " +
                                "rgba(246,239,231,0.45) 18%, " +
                                "#F6EFE7 47%, " +
                                "#F6EFE7 100%)",
                        }}
                    />

                    {/* Bottom continuity */}

                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-porcelain to-transparent" />

                </div>
            </div>

            {/* Scene 01: foreground hero */}

            <div className="relative z-10">
                {hero}
            </div>

            {/* Scene 02: doctor takes over */}

            <div
                ref={doctorScene}
                className="relative z-10 bg-porcelain lg:min-h-[100svh]"
            >
                {doctor}
            </div>
        </div>
    );
}
