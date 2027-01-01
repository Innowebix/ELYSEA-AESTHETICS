"use client";

import { useSyncExternalStore } from "react";

import { CLINIC, HOURS, HOURS_GROUPS } from "@/lib/clinic";
import { cn } from "@/lib/utils";

const clock = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: CLINIC.timezone,
});

function subscribe(callback: () => void) {
    const timer = window.setInterval(callback, 60_000);
    document.addEventListener("visibilitychange", callback);

    return () => {
        window.clearInterval(timer);
        document.removeEventListener("visibilitychange", callback);
    };
}

/** Derived from the published weekly hours, in clinic time. */
function getStatus() {
    const parts = Object.fromEntries(
        clock.formatToParts(new Date()).map((part) => [part.type, part.value])
    );
    const now = `${parts.hour}:${parts.minute}`;
    const index = HOURS.findIndex((row) => row.label === parts.weekday);
    const today = HOURS[index];

    if (today?.opens && today.closes) {
        const [opens, closes] = today.time.split(" – ");
        if (now < today.opens) return `closed|Opens today at ${opens}`;
        if (now < today.closes) return `open|Open today until ${closes}`;
    }

    const next = HOURS[(index + 1) % HOURS.length];
    return next.opens
        ? `closed|Opens tomorrow at ${next.time.split(" – ")[0]}`
        : `closed|Closed now`;
}

const fallback = `unknown|${HOURS_GROUPS[0].label}, ${HOURS_GROUPS[0].time}`;

export default function OpenStatus({ className }: { className?: string }) {
    const [state, label] = useSyncExternalStore(
        subscribe,
        getStatus,
        () => fallback
    ).split("|");

    return (
        <span className={cn("inline-flex items-center gap-2.5", className)}>
            <span
                aria-hidden="true"
                className={cn(
                    "h-2 w-2 shrink-0 rounded-full",
                    state === "open" ? "bg-sage" : "bg-gild"
                )}
            />
            {label}
        </span>
    );
}
