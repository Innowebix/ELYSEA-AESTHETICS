"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
    const media = window.matchMedia(QUERY);

    media.addEventListener("change", callback);

    return () => {
        media.removeEventListener("change", callback);
    };
}

function getSnapshot() {
    return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
    // Prefer static rendering until the browser preference
    // is available.
    return true;
}

export function useReducedMotion() {
    return useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
    );
}
