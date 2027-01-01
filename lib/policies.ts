/**
 * The day the clinic approved the privacy policy, cookie policy and terms,
 * as YYYY-MM-DD. The three pages refer to each other, so they share one date.
 *
 * While this is null they are drafts under review: they open on the live site
 * so the clinic can read them, but each says it is a draft, asks search engines
 * not to list it, and is left out of the sitemap. Set a date only after the
 * clinic has approved all three pages and no <Fill> is left in them.
 */
export const POLICIES_APPROVED_ON: string | null = null;

export const PRIVACY_PATH = "/privacy";
export const COOKIES_PATH = "/cookies";
export const TERMS_PATH = "/terms";

export const POLICY_LINKS = [
    { label: "Privacy policy", href: PRIVACY_PATH },
    { label: "Cookie policy", href: COOKIES_PATH },
    { label: "Terms", href: TERMS_PATH },
] as const;
