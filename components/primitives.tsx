"use client";

import { CLINIC_MEDIA } from "@/lib/clinic-media";
import Image from "next/image";
import Link from "next/link";

import { useEffect, useRef, type ReactNode } from "react";
import {
    animate,
    motion,
    useInView,
    useMotionValue,
    useTransform,
} from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { SplitText, EASE_OUT } from "@/components/motion";
import { cn } from "@/lib/utils";

export function Sparkle({ className }: { className?: string; style?: undefined }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
            <path d="M12 0c.7 6.5 5.5 11.3 12 12-6.5.7-11.3 5.5-12 12-.7-6.5-5.5-11.3-12-12C6.5 11.3 11.3 6.5 12 0Z" />
        </svg>
    );
}

export function Em({
    children,
    bright = false,
}: {
    children: ReactNode;
    bright?: boolean;
}) {
    return (
        <em
            className={cn(
                "shimmer-text bg-gradient-to-r bg-clip-text pr-[0.06em] italic text-transparent",
                bright ? "from-petal via-[#E58BA0] to-gild" : "from-copper-text via-rose-text to-gild-text"
            )}
        >
            {children}
        </em>
    );
}

export function Reveal({
    children,
    className,
}: {
    children: ReactNode;
    className?: string;
    delay?: number;
    y?: number;
}) {
    return (
        <div className={className}>
            {children}
        </div>
    );
}

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = "left",
    tone = "dark",
    className,
}: {
    eyebrow: string;
    title: ReactNode;
    description?: string;
    align?: "left" | "center";
    tone?: "dark" | "light";
    className?: string;
}) {
    return (
        <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
            <Reveal>
                <span
                    className={cn(
                        "inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.3em]",
                        tone === "dark" ? "text-copper-text" : "text-[#D8B27C]"
                    )}
                >
                    <span
                        aria-hidden="true"
                        className="h-px w-8 bg-current"
                    />
                    {eyebrow}
                    {align === "center" && <span className="h-px w-8 bg-current" />}
                </span>
            </Reveal>

            <h2
                className={cn(
                    "mt-4 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.4rem]",
                    tone === "light" ? "text-cream" : "text-plum"
                )}
            >
                {title}
            </h2>

            {description && (
                <p
                    className={cn(
                        "mt-5 text-base leading-relaxed sm:text-lg",
                        tone === "dark" ? "text-plum/80" : "text-cream/75"
                    )}
                >
                    {description}
                </p>
            )}
        </div>
    );
}

export function Counter({
    value,
    prefix = "",
    suffix = "",
    decimals = 0,
    className,
}: {
    value: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
    className?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const inView = useInView(ref, { once: true, margin: "-40px" });
    const reducedMotion = useReducedMotion();
    const mv = useMotionValue(0);
    const text = useTransform(mv, (v) => `${prefix}${v.toFixed(decimals)}${suffix}`);

    useEffect(() => {
        if (!inView) return;
        if (reducedMotion) {
            mv.set(value);
            return;
        }
        const controls = animate(mv, value, { duration: 2, ease: EASE_OUT });
        return () => controls.stop();
    }, [inView, reducedMotion, value, mv]);

    return (
        <motion.span ref={ref} className={className}>
            {text}
        </motion.span>
    );
}

export function Stat({
    value,
    prefix = "",
    suffix = "",
    label,
    className,
}: {
    value: number;
    prefix?: string;
    suffix?: string;
    label: string;
    className?: string;
}) {
    return (
        <Reveal className={className} y={18}>
            <Counter
                value={value}
                prefix={prefix}
                suffix={suffix}
                className="font-display text-4xl font-medium sm:text-5xl"
            />
            <div className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] opacity-60">
                {label}
            </div>
        </Reveal>
    );
}

export function Monogram({
    initials,
    gradient,
    className,
}: {
    initials: string;
    gradient: string;
    className?: string;
}) {
    return (
        <span
            className={cn(
                "grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br text-xs font-bold text-cream ring-2 ring-cream/70 transition-transform duration-500 hover:scale-110",
                gradient,
                className
            )}
        >
            {initials}
        </span>
    );
}

export function Logo({
    tone = "dark",
    className,
}: {
    tone?: "dark" | "light";
    className?: string;
}) {
    return (
        <Link
            href="/"
            className={cn("group inline-flex items-center gap-2.5 text-left", className)}
            aria-label="Elysèa Aesthetics — go to homepage"
        >
            <span className={cn("relative grid h-12 w-12 shrink-0 place-items-center transition-all duration-500 group-hover:-translate-y-0.5",tone==="light"?"overflow-hidden rounded-[14px] border border-white/70 bg-[#FFF9F0] p-1 shadow-[0_5px_18px_rgba(0,0,0,0.32)]":"rounded-full")}>
                {tone==="dark"&&<span className="logo-halo absolute inset-1 rounded-full bg-gild/20 blur-md"/>}
                <Image
                    src={CLINIC_MEDIA.brandEmblem}
                    alt=""
                    width={48}
                    height={48}
                    sizes="44px"
                    draggable={false}
                    className="relative h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                />
            </span>
            <span className="flex flex-col">
                <span
                    className={cn(
                        "font-display text-lg font-semibold leading-none tracking-[0.22em]",
                        tone === "dark" ? "text-plum" : "text-[#FFF9F0]"
                    )}
                >
                    ELYSÈA
                </span>
                <span
                    className={cn(
                        "mt-1 text-[8.5px] font-bold leading-none tracking-[0.5em] transition-all duration-500 group-hover:tracking-[0.62em]",
                        tone === "dark" ? "text-copper-text" : "text-gild"
                    )}
                >
                    AESTHETICS
                </span>
            </span>
        </Link>
    );
}

export { SplitText };
