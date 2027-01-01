import { isProduction, SITE_URL } from "@/lib/seo";
import { CLINIC } from "@/lib/clinic";
import Navbar from "@/components/navbar";
import MobileContactBar from "@/components/mobile-contact-bar";
import { STORY_LINKS } from "@/lib/story";
import Footer from "@/components/footer";
import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/smooth-scroll";
import Overture from "@/components/overture";
import { OVERTURE_SCRIPT } from "@/lib/overture";
import Atmosphere from "@/components/atmosphere";
import AnalyticsConsent from "@/components/analytics-consent";

const GTM_ID = "GTM-TM8W8CM3";

const display = Fraunces({
    subsets: ["latin"],
    style: ["normal", "italic"],
    variable: "--font-display",
    display: "swap",
});

const sans = Manrope({
    subsets: ["latin"],
    variable: "--font-sans",
    display: "swap",
});

export const metadata: Metadata = {
    metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
    title: `${CLINIC.name} | Skin, Hair & Laser Care in ${CLINIC.city}`,
    description:
        `Explore skin, cosmetic, facial, hair, laser and minor-procedure services at ${CLINIC.name} in ${CLINIC.cityRegion}. Contact the clinic directly for service details and availability.`,
    keywords: [
        CLINIC.name,
        `skin clinic ${CLINIC.city}`,
        `hair clinic ${CLINIC.city}`,
        `laser clinic ${CLINIC.city}`,
        `aesthetic clinic ${CLINIC.region}`,
    ],
    openGraph: {
        title: `${CLINIC.name} | ${CLINIC.city}`,
        description:
            `Skin, cosmetic, facial, hair, laser and minor-procedure services in ${CLINIC.cityRegion}. Contact ${CLINIC.name} for enquiries.`,
        type: "website",
        locale: "en_IN",
    },
};

export const viewport: Viewport = {
    themeColor: "#3A2430",
    width: "device-width",
    initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html
            lang="en"
            className={`${display.variable} ${sans.variable}`}
            // The opening screen's script marks this element before React loads.
            suppressHydrationWarning
        >

            <body>
                <script dangerouslySetInnerHTML={{ __html: OVERTURE_SCRIPT }} />
                <AnalyticsConsent gtmId={GTM_ID} live={isProduction} />
                <SmoothScroll>
                    <Overture />
                    <a
                        href="#main-content"
                        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-full focus:bg-plum focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-cream"
                    >
                        Skip to main content
                    </a>
                    <div className="relative">
                        <Navbar />
                        <noscript>
                            <style>{`
                                .js-only-menu-trigger,
                                .js-only-disclaimer {
                                    display: none !important;
                                }
                            `}</style>

                            <nav
                                aria-label="Fallback mobile navigation"
                                className="border-b border-sand bg-cream px-6 pb-6 pt-24 xl:hidden"
                            >
                                <p className="mb-4 text-sm font-bold text-wine">
                                    Explore Elysèa
                                </p>

                                <ul className="grid grid-cols-2 gap-2">
                                    {STORY_LINKS.map((link) => (
                                        <li key={link.href}>
                                            <a
                                                href={link.href}
                                                className="flex min-h-11 items-center rounded-xl border border-plum/15 px-3 py-2 text-sm font-semibold text-plum"
                                            >
                                                {link.label}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        </noscript>
                        <div id="page-content" className="pb-[calc(3.625rem+env(safe-area-inset-bottom))] md:pb-0">
                            <main id="main-content" tabIndex={-1} className="relative">
                                {children}
                            </main>
                            <Footer />
                        </div>
                    </div>
                    <Atmosphere />
                    <MobileContactBar />
                </SmoothScroll>
                <div className="grain" aria-hidden="true" />
            </body>
        </html>
    );
}
