"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { GoogleTagManager } from "@next/third-parties/google";

import {
    readAnalyticsChoice,
    saveAnalyticsChoice,
    subscribeToAnalyticsChoice,
} from "@/lib/consent";
import { COOKIES_PATH } from "@/lib/policies";

/** "unknown" until the page is running in the visitor's browser. */
function useAnalyticsChoice() {
    return useSyncExternalStore(
        subscribeToAnalyticsChoice,
        readAnalyticsChoice,
        () => "unknown" as const
    );
}

// Both answers look the same, so neither is pushed on the visitor.
const answer =
    "inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-plum px-6 text-[15px] font-semibold text-plum transition-colors duration-300 hover:bg-plum hover:text-cream";

/** Loads Tag Manager only after the visitor accepts. */
export default function AnalyticsConsent({
    gtmId,
    live,
}: {
    gtmId: string;
    /** False on local and preview sites, which show the bar but load nothing. */
    live: boolean;
}) {
    const choice = useAnalyticsChoice();

    if (choice === "accepted") {
        return live ? <GoogleTagManager gtmId={gtmId} /> : null;
    }

    if (choice !== null) return null;

    return (
        <section
            aria-label="Analytics choice"
            className="fixed inset-x-3 bottom-[calc(4.375rem+env(safe-area-inset-bottom))] z-[105] rounded-[24px] border border-plum/15 bg-cream p-4 text-plum shadow-[0_12px_40px_rgba(33,18,25,0.22)] md:inset-x-6 md:bottom-4 md:flex md:items-center md:justify-between md:gap-8 md:py-3 md:pl-7 md:pr-3"
        >
            <p className="text-sm leading-relaxed md:text-[15px]">
                May Google Analytics record which pages you open here, including
                treatment pages? It uses cookies.{" "}
                <Link
                    href={COOKIES_PATH}
                    className="font-semibold underline decoration-plum/35 underline-offset-4 hover:text-wine"
                >
                    Cookie policy
                </Link>
            </p>
            <div className="mt-3 flex shrink-0 gap-3 md:mt-0">
                <button type="button" className={answer} onClick={() => saveAnalyticsChoice("declined")}>
                    Decline
                </button>
                <button type="button" className={answer} onClick={() => saveAnalyticsChoice("accepted")}>
                    Accept
                </button>
            </div>
        </section>
    );
}

/** Shows the current choice on the policy pages and lets it be changed. */
export function AnalyticsChoiceControl() {
    const choice = useAnalyticsChoice();

    if (choice !== "accepted" && choice !== "declined") return null;

    const accepted = choice === "accepted";

    return (
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <p aria-live="polite" className="text-[15px] font-semibold">
                Google Analytics is {accepted ? "on" : "off"} in this browser.
            </p>
            <button
                type="button"
                className="inline-flex min-h-12 items-center rounded-full border border-plum px-6 text-[15px] font-semibold transition-colors duration-300 hover:bg-plum hover:text-cream"
                onClick={() => saveAnalyticsChoice(accepted ? "declined" : "accepted")}
            >
                Turn it {accepted ? "off" : "on"}
            </button>
        </div>
    );
}
