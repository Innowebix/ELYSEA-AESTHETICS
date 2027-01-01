"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Share of the scrolled distance by which the photograph stays behind. */
const LAG = 0.4;

/**
 * Parallax for hero photographs. Current browsers run it from the stylesheet,
 * off the main thread. This script only covers browsers without
 * scroll-driven animations, such as Firefox and older iPhones.
 */
export default function HeroDepth({
    className,
    children,
}: {
    className?: string;
    children: ReactNode;
}) {
    const layer = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = layer.current;
        if (!element || CSS.supports("animation-timeline: scroll()")) return;

        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame = 0;

        const draw = () => {
            frame = 0;
            const distance = Math.min(
                Math.max(0, window.scrollY),
                window.innerHeight * 1.2
            );
            element.style.transform = reduced.matches
                ? ""
                : `translate3d(0, ${distance * LAG}px, 0)`;
        };
        const schedule = () => {
            frame ||= window.requestAnimationFrame(draw);
        };

        draw();
        window.addEventListener("scroll", schedule, { passive: true });
        reduced.addEventListener("change", schedule);

        return () => {
            window.removeEventListener("scroll", schedule);
            reduced.removeEventListener("change", schedule);
            window.cancelAnimationFrame(frame);
        };
    }, []);

    return (
        <div ref={layer} className={className}>
            {children}
        </div>
    );
}
