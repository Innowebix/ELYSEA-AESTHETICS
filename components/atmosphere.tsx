"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const FINE_POINTER_QUERY = "(pointer: fine)";

function subscribeToFinePointer(callback: () => void) {
    const media = window.matchMedia(FINE_POINTER_QUERY);

    media.addEventListener("change", callback);

    return () => {
        media.removeEventListener("change", callback);
    };
}

function getFinePointerSnapshot() {
    return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getServerFinePointerSnapshot() {
    return false;
}

const hidden = { opacity: 0, display: "none" } as const;

/** How the glow trails the pointer. */
const SPRING = { stiffness: 90, damping: 22, mass: 0.7 };
const GLOW_RADIUS = 260;

/**
 * Evening light over the footer.
 * It fades in with the footer and is switched off everywhere else, so page
 * photographs keep their true colours and scrolling stays light.
 */
export default function Atmosphere() {
    const reduced = useReducedMotion();
    const light = useRef<HTMLDivElement>(null);
    const glow = useRef<HTMLDivElement>(null);
    const vignette = useRef<HTMLDivElement>(null);
    const fine = useSyncExternalStore(
        subscribeToFinePointer,
        getFinePointerSnapshot,
        getServerFinePointerSnapshot
    );

    useEffect(() => {
        if (reduced) return;

        const update = () => {
            const footer = document.querySelector("#page-content > footer");
            if (!footer) return;
            const visible =
                window.innerHeight - footer.getBoundingClientRect().top;
            const presence = Math.min(
                1,
                Math.max(0, visible / (window.innerHeight * 0.6))
            );

            for (const { current } of [light, glow, vignette]) {
                if (!current) continue;
                current.style.opacity = String(presence);
                current.style.display = presence === 0 ? "none" : "block";
            }
        };

        update();
        window.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);

        return () => {
            window.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [reduced, fine]);

    useEffect(() => {
        if (reduced || !fine) return;

        const target = { x: -400, y: -400 };
        const position = { x: -400, y: -400 };
        const velocity = { x: 0, y: 0 };
        let frame = 0;
        let previous = 0;

        const step = (now: number) => {
            // Small fixed steps keep the spring stable on slow frames.
            let remaining = Math.min(0.064, (now - previous) / 1000);
            previous = now;

            while (remaining > 0) {
                const dt = Math.min(0.008, remaining);
                remaining -= dt;
                for (const axis of ["x", "y"] as const) {
                    const force =
                        SPRING.stiffness * (target[axis] - position[axis]) -
                        SPRING.damping * velocity[axis];
                    velocity[axis] += (force / SPRING.mass) * dt;
                    position[axis] += velocity[axis] * dt;
                }
            }

            const settled = (["x", "y"] as const).every(
                (axis) =>
                    Math.abs(target[axis] - position[axis]) < 0.1 &&
                    Math.abs(velocity[axis]) < 1
            );

            if (glow.current) {
                glow.current.style.transform =
                    `translate3d(${position.x}px, ${position.y}px, 0)`;
            }

            frame = settled ? 0 : window.requestAnimationFrame(step);
        };

        const move = (event: PointerEvent) => {
            target.x = event.clientX - GLOW_RADIUS;
            target.y = event.clientY - GLOW_RADIUS;

            if (glow.current?.style.display === "none") {
                // Nothing to animate: keep up with the pointer silently.
                Object.assign(position, target);
                velocity.x = velocity.y = 0;
                glow.current.style.transform =
                    `translate3d(${position.x}px, ${position.y}px, 0)`;
                return;
            }

            if (!frame) {
                previous = performance.now();
                frame = window.requestAnimationFrame(step);
            }
        };

        window.addEventListener("pointermove", move, { passive: true });

        return () => {
            window.removeEventListener("pointermove", move);
            window.cancelAnimationFrame(frame);
        };
    }, [reduced, fine]);

    if (reduced) return null;

    return (
        <>
            <div
                ref={light}
                style={hidden}
                className="pointer-events-none fixed inset-0 z-[95] mix-blend-soft-light"
                aria-hidden="true"
            >
                <div className="absolute inset-0 bg-[radial-gradient(120%_100%_at_25%_75%,#F6E7CF_0%,#E4B3A4_45%,transparent_80%)] opacity-[0.35]" />
                <div className="absolute inset-0 bg-[radial-gradient(100%_90%_at_70%_60%,#DCE7E4_0%,#E7DAC8_50%,transparent_85%)] opacity-20" />
                <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_100%,#2E4A56_0%,#211219_55%,transparent_85%)] opacity-[0.85]" />
            </div>

            {fine && (
                <div
                    ref={glow}
                    aria-hidden="true"
                    style={{ ...hidden, transform: "translate3d(-400px, -400px, 0)" }}
                    className="pointer-events-none fixed left-0 top-0 z-[96] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,151,63,.20),rgba(196,82,106,.10)_45%,transparent_70%)] mix-blend-screen blur-2xl"
                />
            )}

            <div
                ref={vignette}
                style={hidden}
                className="cine-vignette"
                aria-hidden="true"
            />
        </>
    );
}
