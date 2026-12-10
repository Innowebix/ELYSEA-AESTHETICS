import JsonLd from "@/components/json-ld";
import { getBreadcrumbSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { CLINIC } from "@/lib/clinic";
import {
    getTreatment,
    getTreatmentCategory,
    getTreatmentRouteParams,
    getRelatedTreatments,
    type TreatmentRouteParams,
} from "@/lib/treatments";

interface PageProps {
    params: Promise<TreatmentRouteParams>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return getTreatmentRouteParams();
}

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { category, service } = await params;
    const treatment = getTreatment(category, service);

    if (!treatment) notFound();

    const title = `${treatment.name} in ${CLINIC.city} | ${CLINIC.name}`;
    const description = `Enquire about ${treatment.name} at ${CLINIC.name} in ${CLINIC.cityRegion}. Contact our clinic for information and availability.`;

    return createPageMetadata({
        title,
        description,
        pathname: treatment.href,
        indexable: false,
    });
}

export default async function TreatmentPage({
    params,
}: PageProps) {
    const { category: categorySlug, service } = await params;

    const category = getTreatmentCategory(categorySlug);
    const treatment = getTreatment(categorySlug, service);

    if (!category || !treatment) notFound();

    const related = getRelatedTreatments(categorySlug, service);

    return (
        <div className="relative bg-porcelain">
            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", pathname: "/" },
                    { name: "Treatments", pathname: "/treatments" },
                    { name: category.name, pathname: category.href },
                    { name: treatment.name, pathname: treatment.href },
                ])}
            />
            <header className="mx-auto max-w-7xl px-5 pb-16 pt-32 text-center sm:px-8 sm:pt-40 lg:px-12 lg:pt-48">
                <nav
                    aria-label="Breadcrumb"
                    className="mb-10 flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-plum/75"
                >
                    <Link href="/">Home</Link>
                    <span aria-hidden="true">/</span>
                    <Link href="/treatments">Treatments</Link>
                    <span aria-hidden="true">/</span>
                    <Link href={category.href}>{category.name}</Link>
                    <span aria-hidden="true">/</span>
                    <span aria-current="page">{treatment.name}</span>
                </nav>

                <Link
                    href={category.href}
                    className="inline-flex rounded-full border border-plum/15 px-5 py-2 text-xs font-semibold uppercase tracking-widest text-plum hover:border-copper"
                >
                    {category.name}
                </Link>

                <h1 className="mx-auto mt-8 max-w-5xl break-words font-display text-4xl leading-tight tracking-tight text-plum sm:text-6xl lg:text-7xl">
                    {treatment.name}
                </h1>

                <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-plum/75 sm:text-lg">
                    Explore treatment information and availability
                    at {CLINIC.name} in {CLINIC.cityRegion}.
                </p>

                <a
                    href={treatment.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-plum px-8 py-4 text-sm font-semibold text-cream hover:bg-ink"
                >
                    <MessageCircle aria-hidden="true" className="h-5 w-5" />
                    Enquire about this treatment
                </a>
            </header>

            <div className="mx-auto grid max-w-7xl gap-6 px-5 pb-20 sm:px-8 lg:grid-cols-3 lg:px-12">
                <section className="rounded-[28px] border border-plum/10 bg-cream p-7 sm:p-10 lg:col-span-2">
                    <p className="text-xs font-semibold uppercase tracking-widest text-plum/70">
                        Treatment information
                    </p>

                    <h2 className="mt-4 font-display text-3xl text-plum sm:text-4xl">
                        Personalised care begins with a conversation.
                    </h2>

                    <p className="mt-6 leading-relaxed text-plum/75">
                        {treatment.name} is listed within our {category.name.toLowerCase()} services.
                        Contact our clinic to discuss your concerns and obtain
                        information about this treatment.
                    </p>

                    <p className="mt-4 leading-relaxed text-plum/75">
                        Treatment suitability, potential risks, expected outcomes
                        and costs should be discussed with the treating professional
                        before proceeding.
                    </p>

                    <Link
                        href="/about"
                        className="mt-8 inline-flex items-center gap-2 font-semibold text-plum hover:underline"
                    >
                        Meet our doctor
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </section>

                <aside className="rounded-[28px] bg-plum p-7 text-cream sm:p-10">
                    <p className="text-xs uppercase tracking-widest text-cream/75">
                        Treatment enquiries
                    </p>

                    <h2 className="mt-4 font-display text-3xl">
                        Let&apos;s connect.
                    </h2>

                    <p className="mt-5 text-sm leading-relaxed text-cream/80">
                        Contact our clinic directly for consultation enquiries,
                        treatment details and availability.
                    </p>

                    <a
                        href={treatment.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 flex min-h-12 items-center justify-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-plum"
                    >
                        <MessageCircle aria-hidden="true" className="h-4 w-4" />
                        WhatsApp enquiry
                    </a>

                    <Link
                        href="/contact"
                        className="mt-3 flex min-h-12 items-center justify-center rounded-full border border-cream/30 px-5 py-3 text-sm font-semibold text-cream"
                    >
                        Clinic contact details
                    </Link>
                </aside>
            </div>

            {related.length > 0 && (
                <section className="border-t border-plum/10 bg-cream px-5 py-20 sm:px-8 lg:px-12">
                    <div className="mx-auto max-w-7xl">
                        <p className="text-xs font-semibold uppercase tracking-widest text-plum/70">
                            The treatment collection
                        </p>

                        <h2 className="mt-4 font-display text-4xl text-plum sm:text-5xl">
                            Explore more {category.name.toLowerCase()} services.
                        </h2>

                        <ul className="mt-10 grid gap-5 md:grid-cols-3">
                            {related.map((item) => (
                                <li key={item.id}>
                                    <Link
                                        href={item.href}
                                        className="group flex h-full items-center justify-between gap-4 rounded-[24px] border border-plum/10 bg-porcelain p-6 hover:border-copper"
                                    >
                                        <span className="font-display text-2xl text-plum">
                                            {item.name}
                                        </span>
                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="h-5 w-5 shrink-0 text-copper"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>

                        <Link
                            href={category.href}
                            className="mt-8 inline-flex items-center gap-2 font-semibold text-plum hover:underline"
                        >
                            View all {category.name} services
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </Link>
                    </div>
                </section>
            )}
        </div>
    );
}
