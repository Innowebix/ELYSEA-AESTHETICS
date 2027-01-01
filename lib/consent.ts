/** The Google Analytics property that the Tag Manager container loads. */
export const ANALYTICS_ID = "G-CP98RJM16B";

const KEY = "elysea-analytics";
const CHANGED = "elysea:analytics-choice";

export type AnalyticsChoice = "accepted" | "declined";

/** Used only when the browser refuses storage, so the bar can still close. */
let unsaved: AnalyticsChoice | null = null;

export function readAnalyticsChoice(): AnalyticsChoice | null {
    try {
        const saved = localStorage.getItem(KEY);
        if (saved === "accepted" || saved === "declined") return saved;
    } catch {
        // Storage is blocked.
    }
    return unsaved;
}

export function subscribeToAnalyticsChoice(callback: () => void) {
    window.addEventListener("storage", callback);
    window.addEventListener(CHANGED, callback);

    return () => {
        window.removeEventListener("storage", callback);
        window.removeEventListener(CHANGED, callback);
    };
}

function removeAnalyticsCookies() {
    // Analytics sets its cookies on the widest domain it can.
    const labels = location.hostname.split(".");
    const domains = labels.map((_, index) => labels.slice(index).join("."));

    for (const cookie of document.cookie.split("; ")) {
        const name = cookie.split("=")[0];
        if (!/^_ga(_|$)/.test(name)) continue;

        const expired = `${name}=; Max-Age=0; path=/`;
        document.cookie = expired;
        for (const domain of domains) {
            document.cookie = `${expired}; domain=.${domain}`;
        }
    }
}

export function saveAnalyticsChoice(choice: AnalyticsChoice) {
    const previous = readAnalyticsChoice();

    unsaved = choice;
    try {
        localStorage.setItem(KEY, choice);
    } catch {
        // Storage is blocked. The choice lasts until the page is closed.
    }

    if (choice === "declined") {
        Object.assign(window, { [`ga-disable-${ANALYTICS_ID}`]: true });
        removeAnalyticsCookies();

        // A script that is already running can only be removed by a reload.
        if (previous === "accepted") {
            location.reload();
            return;
        }
    }

    window.dispatchEvent(new Event(CHANGED));
}
