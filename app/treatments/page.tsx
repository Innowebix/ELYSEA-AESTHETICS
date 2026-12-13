import { createPageMetadata } from "@/lib/seo";
import TreatmentCategoryNavigation from "@/components/treatment-category-navigation";
import type { Metadata } from "next";
import Link from "next/link";
import TreatmentDirectory from "@/components/treatment-directory";
import { CLINIC } from "@/lib/clinic";
import { TREATMENT_STATS } from "@/lib/treatments";

export const metadata: Metadata = createPageMetadata({
    title: `Treatments & Services | ${CLINIC.name}`,
    description: `Explore skin, hair, laser, medical facial and aesthetic services at ${CLINIC.name} in ${CLINIC.cityRegion}.`,
    pathname: "/treatments",
});

export default function TreatmentsPage() {
    return (
        <div className="relative bg-porcelain">
            <header className="mx-auto max-w-7xl px-5 pb-10 pt-28 text-center sm:px-8 sm:pt-32 lg:px-12 lg:pb-12 lg:pt-36">
                <nav
                    aria-label="Breadcrumb"
                    className="mb-7 flex items-center justify-center gap-3 text-xs font-medium text-plum/70"
                >
                    <Link
                        href="/"
                        className="hover:underline"
                    >
                        Home
                    </Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">Treatments</span>
                </nav>

                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-plum/75">
                    The Treatment Collection
                </p>

                <h1 className="font-display text-5xl leading-[1.08] tracking-tight text-plum sm:text-6xl lg:text-8xl">
                    Care, curated
                    <br />
                    <span className="italic text-copper">
                        around you.
                    </span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-plum/75 sm:text-lg">
                    Discover our collection of skin, hair, laser,
                    medical facial and aesthetic services.
                    Connect with our clinic to learn more about
                    the treatments available.
                </p>

                <div className="mx-auto mt-10 flex max-w-sm items-center justify-center divide-x divide-plum/15">
                    <div className="flex-1 px-4">
                        <p className="font-display text-4xl text-plum">
                            {TREATMENT_STATS.categoryCount}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-widest text-plum/70">
                            Categories
                        </p>
                    </div>

                    <div className="flex-1 px-4">
                        <p className="font-display text-4xl text-plum">
                            {TREATMENT_STATS.serviceCount}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-widest text-plum/70">
                            Treatments
                        </p>
                    </div>
                </div>
            </header>

            <div className="mx-auto mb-8 max-w-7xl px-5 sm:px-8 lg:px-12">
                <TreatmentCategoryNavigation />
            </div>

            <TreatmentDirectory />

            <section className="border-t border-plum/10 bg-cream px-6 py-14 text-center sm:py-16">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-plum/70">
                    We are here to help
                </p>

                <h2 className="font-display text-4xl text-plum sm:text-5xl">
                    Have a question?
                </h2>

                <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-plum/75 sm:text-base">
                    Contact our clinic for information about treatment
                    options, availability and consultations.
                </p>

                <Link
                    href="/contact"
                    className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-plum px-8 py-4 text-sm font-semibold text-cream hover:bg-ink"
                >
                    Contact our clinic
                </Link>
            </section>
        </div>
    );
}
