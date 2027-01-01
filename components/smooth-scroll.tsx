"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    type ReactNode,
} from "react";

import Lenis from "lenis";

type SmoothScrollContextValue = {
    scrollTo: (target: string) => void;
    stop: () => void;
    start: () => void;
};

const SmoothScrollContext =
    createContext<SmoothScrollContextValue>({
        scrollTo: () => {},
        stop: () => {},
        start: () => {},
    });

export const useSmoothScroll = () =>
    useContext(SmoothScrollContext);

export function SmoothScroll({
    children,
}: {
    children: ReactNode;
}) {
    const lenisRef = useRef<Lenis | null>(null);

    const pauseDepthRef = useRef(0);

    useEffect(() => {
        const preference = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let frame = 0;

        const destroyLenis = () => {
            if (frame) {
                window.cancelAnimationFrame(frame);
                frame = 0;
            }

            lenisRef.current?.destroy();
            lenisRef.current = null;
        };

        const syncPreference = () => {
            destroyLenis();

            if (preference.matches) return;

            const lenis = new Lenis({
                duration: 1.15,
                easing: (t) =>
                    Math.min(
                        1,
                        1.001 - Math.pow(2, -10 * t)
                    ),
                smoothWheel: true,
                touchMultiplier: 1.5,
            });

            lenisRef.current = lenis;

            if (pauseDepthRef.current > 0) {
                lenis.stop();
            }

            const raf = (time: number) => {
                lenis.raf(time);

                frame =
                    window.requestAnimationFrame(raf);
            };

            frame = window.requestAnimationFrame(raf);
        };

        syncPreference();

        preference.addEventListener(
            "change",
            syncPreference
        );

        return () => {
            preference.removeEventListener(
                "change",
                syncPreference
            );

            destroyLenis();
        };
    }, []);

    const scrollTo = useCallback((target: string) => {
        if (pauseDepthRef.current > 0) return;

        const element =
            document.querySelector<HTMLElement>(target);

        if (!element) return;

        if (element.id === "main-content") {
            element.focus({
                preventScroll: true,
            });
        }

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (lenisRef.current && !reducedMotion) {
            // Lenis already applies the element's own scroll margin.
            const margin = parseFloat(
                getComputedStyle(element).scrollMarginTop
            ) || 0;

            lenisRef.current.scrollTo(element, {
                offset: Math.min(0, margin - 88),
                duration: 1.4,
            });

            return;
        }

        element.scrollIntoView({
            behavior: reducedMotion ? "auto" : "smooth",
            block: "start",
        });
    }, []);

    const stop = useCallback(() => {
        pauseDepthRef.current += 1;

        if (pauseDepthRef.current === 1) {
            lenisRef.current?.stop();
        }
    }, []);

    const start = useCallback(() => {
        if (pauseDepthRef.current === 0) return;

        pauseDepthRef.current -= 1;

        if (pauseDepthRef.current === 0) {
            lenisRef.current?.start();
        }
    }, []);

    return (
        <SmoothScrollContext.Provider
            value={{
                scrollTo,
                stop,
                start,
            }}
        >
            {children}
        </SmoothScrollContext.Provider>
    );
}
