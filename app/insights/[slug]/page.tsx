import JsonLd from "@/components/json-ld";
import { getBreadcrumbSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageLinks } from "@/components/inner-page";
import { CLINIC } from "@/lib/clinic";
import {
    getInsight,
    getInsightRouteParams,
    getRelatedInsights,
} from "@/lib/insights";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
    return getInsightRouteParams();
}

export async function generateMetadata({
    params,
}: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const article = getInsight(slug);

    if (!article) notFound();

    const title = `${article.title} | ${CLINIC.name}`;

    return createPageMetadata({
        title,
        description: article.excerpt,
        pathname: `/insights/${article.slug}`,
        type: "article",
        indexable: false,
    });
}

export default async function InsightPage({
    params,
}: PageProps) {
    const { slug } = await params;
    const article = getInsight(slug);

    if (!article) notFound();

    const related = getRelatedInsights(slug);

    return (
        <div className="relative bg-porcelain">
            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", pathname: "/" },
                    { name: "Insights", pathname: "/insights" },
                    { name: article.title, pathname: `/insights/${article.slug}` },
                ])}
            />
            <article>
                <header className="mx-auto max-w-5xl px-5 pb-14 pt-32 sm:px-8 sm:pt-40 lg:pt-48">
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-10 flex flex-wrap items-center gap-3 text-xs font-medium text-plum/75"
                    >
                        <Link href="/">Home</Link>
                        <span aria-hidden="true">/</span>
                        <Link href="/insights">Insights</Link>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">
                            {article.title}
                        </span>
                    </nav>

                    <p className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-plum/75">
                        {article.category}
                    </p>

                    <h1 className="font-display text-4xl leading-tight tracking-tight text-plum sm:text-6xl lg:text-7xl">
                        {article.title}
                    </h1>

                    <p className="mt-6 max-w-3xl text-base leading-relaxed text-plum/75 sm:text-xl">
                        {article.excerpt}
                    </p>

                    {article.review && (
                        <div className="mt-6 border-l border-copper pl-5 text-sm leading-relaxed text-plum/75">
                            <p>Reviewed by {article.review.reviewer}</p>
                            <p>
                                Review date:{" "}
                                <time dateTime={article.review.reviewedOn}>
                                    {article.review.reviewedOn}
                                </time>
                            </p>
                        </div>
                    )}
                </header>

                <div className="mx-auto max-w-5xl px-5 pb-20 sm:px-8">
                    <div className="rounded-[28px] border border-plum/10 bg-cream p-7 sm:p-12 lg:p-16">
                        {article.sections.map((section, index) => (
                            <section
                                key={index}
                                className="mb-12 last:mb-0"
                            >
                                <h2 className="font-display text-3xl leading-tight text-plum sm:text-4xl">
                                    {section.heading}
                                </h2>

                                {section.paragraphs.map(
                                    (paragraph, paragraphIndex) => (
                                        <p
                                            key={paragraphIndex}
                                            className="mt-5 text-base leading-relaxed text-plum/80"
                                        >
                                            {paragraph}
                                        </p>
                                    )
                                )}
                            </section>
                        ))}

                        {article.links && article.links.length > 0 && (
                            <section className="mt-12 border-t border-plum/10 pt-8">
                                <h2 className="font-display text-2xl text-plum">
                                    Helpful links
                                </h2>

                                <ul className="mt-5 space-y-3">
                                    {article.links.map((link) => (
                                        <li key={link.href}>
                                            <Link
                                                href={link.href}
                                                className="inline-flex min-h-11 items-center gap-3 text-sm font-semibold text-plum hover:underline"
                                            >
                                                {link.label}
                                                <ArrowUpRight
                                                    aria-hidden="true"
                                                    className="h-4 w-4 text-copper"
                                                />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {article.kind === "medical" && (
                            <aside className="mt-12 rounded-2xl border border-plum/10 bg-porcelain p-6 text-sm leading-relaxed text-plum/75">
                                This information is educational and is
                                not a substitute for individual medical
                                advice, diagnosis or treatment.
                            </aside>
                        )}
                    </div>
                </div>
            </article>

            {related.length > 0 && (
                <section className="bg-cream px-5 py-20 sm:px-8 lg:px-12">
                    <div className="mx-auto max-w-7xl">
                        <h2 className="font-display text-4xl text-plum">
                            Continue reading
                        </h2>

                        <ul className="mt-8 grid gap-5 md:grid-cols-3">
                            {related.map((item) => (
                                <li key={item.slug}>
                                    <Link
                                        href={`/insights/${item.slug}`}
                                        className="flex h-full items-center justify-between gap-4 rounded-[24px] border border-plum/10 bg-porcelain p-6"
                                    >
                                        <span className="font-display text-2xl text-plum">
                                            {item.title}
                                        </span>
                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="h-5 w-5 shrink-0 text-copper"
                                        />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            )}

            <PageLinks
                title="There is more to discover."
                description="Continue exploring our clinic guides or find information about our available treatments."
                primary={{
                    label: "All insights",
                    href: "/insights",
                }}
                secondary={{
                    label: "Explore treatments",
                    href: "/treatments",
                }}
            />
        </div>
    );
}
