"use client";

import { useEffect, type CSSProperties } from "react";
import { useSmoothScroll } from "@/components/smooth-scroll";
import { CLINIC } from "@/lib/clinic";
import { OVERTURE_END } from "@/lib/overture";
import styles from "./overture.module.css";

const order = (index: number) => ({ "--i": index }) as CSSProperties;

/** Opening screen. lib/overture.ts decides when it plays and when it leaves. */
export default function Overture() {
    const { stop, start } = useSmoothScroll();

    useEffect(() => {
        if (!document.documentElement.hasAttribute("data-overture")) return;

        let paused = true;
        const resume = () => {
            if (!paused) return;
            paused = false;
            start();
        };

        stop();
        window.addEventListener(OVERTURE_END, resume);

        return () => {
            window.removeEventListener(OVERTURE_END, resume);
            resume();
        };
    }, [stop, start]);

    return (
        <div id="overture" className={styles.screen} data-nosnippet="">
            <div aria-hidden="true">
                <div className={`${styles.panel} ${styles.top}`} />
                <div className={`${styles.panel} ${styles.bottom}`} />

                <div className={styles.content}>
                    <div className={styles.glow} />
                    <p className={styles.place}>Est. 2026 · {CLINIC.city}</p>
                    <p className={styles.name}>
                        {Array.from(CLINIC.brandName, (letter, index) => (
                            <span key={index} style={order(index)}>
                                {letter}
                            </span>
                        ))}
                    </p>
                    <div className={styles.line} />
                    <p className={styles.welcome}>
                        {"Take a breath. You\u2019re here.".split(" ").map((word, index) => (
                            <span key={index} style={order(index)}>
                                {word}{" "}
                            </span>
                        ))}
                    </p>
                    <p className={styles.motto}>
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 0c.7 6.5 5.5 11.3 12 12-6.5.7-11.3 5.5-12 12-.7-6.5-5.5-11.3-12-12C6.5 11.3 11.3 6.5 12 0Z" />
                        </svg>
                        The art of luminous skin
                    </p>
                </div>
            </div>

            <button
                type="button"
                data-overture-skip=""
                aria-label="Skip opening screen"
                className={styles.skip}
            >
                Skip
            </button>
        </div>
    );
}
