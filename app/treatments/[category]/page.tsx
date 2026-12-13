import JsonLd from "@/components/json-ld";
import { getBreadcrumbSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import TreatmentCard from "@/components/treatment-card";
import TreatmentCategoryNavigation from "@/components/treatment-category-navigation";
import { CLINIC } from "@/lib/clinic";
import {
    getCategoryRouteParams,
    getTreatmentCategory,
} from "@/lib/treatments";

interface PageProps {
    params: Promise<{
        category: string;
    }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return getCategoryRouteParams();
}

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { category: slug } = await params;
    const category = getTreatmentCategory(slug);

    if (!category) {
        notFound();
    }

    const title = `${category.name} Treatments in ${CLINIC.city} | ${CLINIC.name}`;

    const description =
        `Explore ${category.name.toLowerCase()} services at ${CLINIC.name} in ${CLINIC.city}. Contact our clinic for treatment information and availability.`;

    return createPageMetadata({
        title,
        description,
        pathname: category.href,
    });
}

export default async function CategoryPage({
    params,
}: PageProps) {
    const { category: slug } = await params;
    const category = getTreatmentCategory(slug);

    if (!category) {
        notFound();
    }

    return (
        <div className="relative bg-porcelain">
            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", pathname: "/" },
                    { name: "Treatments", pathname: "/treatments" },
                    { name: category.name, pathname: category.href },
                ])}
            />
            <header className="mx-auto max-w-7xl px-5 pb-10 pt-28 text-center sm:px-8 sm:pt-32 lg:px-12 lg:pb-14 lg:pt-36">
                <nav
                    aria-label="Breadcrumb"
                    className="mb-7 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-plum/75"
                >
                    <Link href="/" className="hover:underline">
                        Home
                    </Link>
                    <span aria-hidden="true">/</span>
                    <Link
                        href="/treatments"
                        className="hover:underline"
                    >
                        Treatments
                    </Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">
                        {category.name}
                    </span>
                </nav>

                <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-plum/75">
                    The Treatment Collection
                </p>

                <h1 className="font-display text-5xl leading-tight tracking-tight text-plum sm:text-6xl lg:text-8xl">
                    {category.name}
                    <span className="mt-2 block italic text-copper">
                        Treatments
                    </span>
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-plum/75 sm:text-lg">
                    Explore our {category.name.toLowerCase()} services
                    and contact our clinic for information about
                    treatment options, suitability and availability.
                </p>

                <p className="mt-8 text-sm font-semibold tracking-wide text-plum/75">
                    {category.serviceCount} available services
                </p>

                <a
                    href={category.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-ink"
                >
                    <MessageCircle
                        aria-hidden="true"
                        className="h-5 w-5"
                    />
                    Enquire about {category.name}
                </a>
            </header>

            <div className="mx-auto max-w-7xl px-5 pb-16 sm:px-8 lg:px-12">
                <TreatmentCategoryNavigation
                    activeCategory={category.slug}
                />

                <section
                    aria-label={`${category.name} services`}
                    className="mt-14"
                >
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                        <div>
                            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-plum/70">
                                Our services
                            </p>
                            <p className="font-display text-4xl text-plum sm:text-5xl">
                                Explore the collection.
                            </p>
                        </div>

                        <p className="text-sm text-plum/75">
                            {category.serviceCount} treatments
                        </p>
                    </div>

                    <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {category.services.map((treatment) => (
                            <li key={treatment.id}>
                                <TreatmentCard treatment={treatment} />
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            <section className="border-t border-plum/10 bg-cream px-6 py-14 text-center sm:py-16">
                <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-plum/70">
                    Personalised attention
                </p>

                <h2 className="font-display text-4xl text-plum sm:text-5xl">
                    Let&apos;s discuss your concerns.
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-plum/75">
                    Our clinic can help you learn more about the
                    available services and whether a consultation
                    may be appropriate for you.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a
                        href={category.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-cream hover:bg-ink"
                    >
                        <MessageCircle
                            aria-hidden="true"
                            className="h-4 w-4"
                        />
                        WhatsApp enquiry
                    </a>

                    <Link
                        href="/contact"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-plum/20 px-7 py-3.5 text-sm font-semibold text-plum hover:border-copper"
                    >
                        Visit our clinic
                        <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4"
                        />
                    </Link>
                </div>
            </section>
        </div>
    );
}
