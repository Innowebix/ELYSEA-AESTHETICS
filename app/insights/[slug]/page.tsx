import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
    ArrowLeft,
    ArrowUpRight,
} from "lucide-react";

import JsonLd from "@/components/json-ld";
import { getBreadcrumbSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";
import { CLINIC } from "@/lib/clinic";
import { TREATMENT_MEDIA } from "@/lib/treatment-media";

import {
    getInsight,
    getInsightRouteParams,
    getRelatedInsights,
} from "@/lib/insights";

import styles from "../journal.module.css";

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

    return createPageMetadata({
        title: `${article.title} | ${CLINIC.name}`,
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

    const cover =
        slug === "exploring-the-elysea-treatment-collection"
            ? TREATMENT_MEDIA["medical-facials"]
            : undefined;

    return (
        <div className="bg-porcelain text-plum">

            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", pathname: "/" },
                    { name: "Insights", pathname: "/insights" },
                    {
                        name: article.title,
                        pathname: `/insights/${article.slug}`,
                    },
                ])}
            />

            <article>

                {/* Magazine-inspired article masthead */}

                <header className={styles.articleHeader}>

                    <div className={styles.container}>

                        <nav
                            aria-label="Breadcrumb"
                            className="flex flex-wrap gap-3
                                text-xs text-plum/75"
                        >
                            <Link href="/">Home</Link>

                            <span aria-hidden="true">/</span>

                            <Link href="/insights">Insights</Link>

                            <span aria-hidden="true">/</span>

                            <span aria-current="page">
                                {article.title}
                            </span>
                        </nav>

                        <div className={styles.articleHeading}>

                            <Link
                                href="/insights"
                                className={styles.eyebrow}
                            >
                                The Elysèa Journal
                            </Link>

                            <p className="mt-6 text-xs font-semibold
                                uppercase tracking-widest
                                text-copper-text">

                                {article.category}

                            </p>

                            <h1 className={styles.articleTitle}>
                                {article.title}
                            </h1>

                            <p className={styles.articleExcerpt}>
                                {article.excerpt}
                            </p>

                            {article.review && (

                                <div className="mx-auto mt-6 max-w-xl
                                    border-t border-plum/15 pt-5
                                    text-sm leading-relaxed text-plum/80">

                                    <p>
                                        Reviewed by {article.review.reviewer}
                                    </p>

                                    <p className="mt-2">
                                        Review date:{" "}
                                        <time dateTime={article.review.reviewedOn}>
                                            {article.review.reviewedOn}
                                        </time>
                                    </p>

                                </div>

                            )}

                        </div>

                        {cover && (

                            <figure className={styles.articleCover}>

                                <Image
                                    src={cover.src}
                                    alt=""
                                    fill
                                    priority
                                    sizes="(min-width:1440px) 1312px, 100vw"
                                    className={styles.articleCoverImage}
                                    style={{
                                        objectPosition: cover.position,
                                    }}
                                />

                            </figure>

                        )}

                        <div className={styles.articleEdition}>

                            <span>{article.category}</span>

                            <span>ELYSÈA / JOURNAL</span>

                        </div>

                    </div>

                </header>

                {/* Focused reading experience */}

                <div className={`${styles.container} ${styles.readingLayout}`}>

                    <aside className={styles.readingSidebar}>

                        <nav aria-label="In this article">

                            <p className={styles.eyebrow}>
                                In this story
                            </p>

                            <ol className="mt-6 space-y-1">

                                {article.sections.map((section, index) => (

                                    <li key={index}>

                                        <a
                                            href={`#chapter-${index + 1}`}
                                            className={styles.chapterLink}
                                        >

                                            <span className="font-display
                                                text-xl italic text-copper-text">

                                                {String(index + 1)
                                                    .padStart(2, "0")}

                                            </span>

                                            <span>{section.heading}</span>

                                        </a>

                                    </li>

                                ))}

                            </ol>

                        </nav>

                        <Link
                            href="/insights"
                            className="mt-7 inline-flex min-h-11
                                items-center gap-3 text-xs
                                font-semibold text-copper-text"
                        >

                            <ArrowLeft
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                            Back to the journal

                        </Link>

                    </aside>

                    <div className={styles.articleBody}>

                        {article.sections.map((section, index) => (

                            <section
                                key={index}
                                id={`chapter-${index + 1}`}
                                className={styles.articleChapter}
                            >

                                <p className={styles.chapterNumber}>
                                    Chapter {String(index + 1).padStart(2, "0")}
                                </p>

                                <h2>{section.heading}</h2>

                                {section.paragraphs.map(
                                    (paragraph, paragraphIndex) => (

                                        <p
                                            key={paragraphIndex}
                                            className={styles.articleParagraph}
                                        >
                                            {paragraph}
                                        </p>

                                    )
                                )}

                            </section>

                        ))}

                        {article.links && article.links.length > 0 && (

                            <section className={styles.helpfulLinks}>

                                <p className={styles.eyebrow}>
                                    Further discovery
                                </p>

                                <h2 className="mt-4 font-display
                                    text-3xl sm:text-4xl">

                                    Helpful links.

                                </h2>

                                <ul className="mt-6 divide-y
                                    divide-plum/15 border-y border-plum/15">

                                    {article.links.map((link) => (

                                        <li key={link.href}>

                                            <Link
                                                href={link.href}
                                                className="flex min-h-14
                                                    items-center justify-between
                                                    gap-4 py-4 text-sm
                                                    font-semibold
                                                    hover:text-copper-text"
                                            >

                                                {link.label}

                                                <ArrowUpRight
                                                    aria-hidden="true"
                                                    className="h-5 w-5
                                                        shrink-0"
                                                />

                                            </Link>

                                        </li>

                                    ))}

                                </ul>

                            </section>

                        )}

                        {article.kind === "medical" && (

                            <aside className="mt-10 border-l-2
                                border-copper bg-cream p-6
                                text-sm leading-[1.85] text-plum/80">

                                This information is educational and is
                                not a substitute for individual medical
                                advice, diagnosis or treatment.

                            </aside>

                        )}

                    </div>

                </div>

            </article>

            {/* Related published articles */}

            {related.length > 0 && (

                <section className="border-t border-plum/10
                    bg-cream py-16 sm:py-24">

                    <div className={styles.container}>

                        <p className={styles.eyebrow}>
                            Continue reading
                        </p>

                        <h2 className="mt-4 font-display
                            text-[clamp(2.5rem,5vw,4.5rem)]">

                            More from
                            <span className="italic text-copper-text">
                                {" "}the journal.
                            </span>

                        </h2>

                        <ul className="mt-10 grid gap-5 md:grid-cols-3">

                            {related.map((item) => (

                                <li key={item.slug}>

                                    <Link
                                        href={`/insights/${item.slug}`}
                                        className={styles.storyTile}
                                    >

                                        <p className={styles.eyebrow}>
                                            {item.category}
                                        </p>

                                        <h3 className="mt-5 font-display
                                            text-3xl leading-tight">

                                            {item.title}

                                        </h3>

                                        <p className="mt-4 text-sm
                                            leading-relaxed text-plum/80">

                                            {item.excerpt}

                                        </p>

                                        <span className="mt-auto flex
                                            items-center justify-between
                                            gap-3 pt-8 text-sm font-semibold">

                                            Read the story

                                            <ArrowUpRight
                                                aria-hidden="true"
                                                className="h-5 w-5"
                                            />

                                        </span>

                                    </Link>

                                </li>

                            ))}

                        </ul>

                    </div>

                </section>

            )}

            {/* Closing editorial invitation */}

            <section className="bg-plum py-20 text-cream sm:py-28">

                <div className={`${styles.container} text-center`}>

                    <p className="text-[11px] font-semibold
                        uppercase tracking-[0.22em] text-gild">
                        Your next chapter
                    </p>

                    <h2 className="mt-6 font-display
                        text-[clamp(3rem,6vw,6rem)]
                        leading-[1.05] tracking-[-0.045em]">

                        Stay curious.

                        <span className="block italic text-gild">
                            Keep discovering.
                        </span>

                    </h2>

                    <div className="mt-9 flex flex-wrap
                        justify-center gap-3">

                        <Link
                            href="/insights"
                            className="inline-flex min-h-12 items-center
                                gap-3 rounded-full bg-cream px-6
                                py-3 text-sm font-semibold text-plum"
                        >
                            <ArrowLeft
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                            Back to the journal

                        </Link>

                        <Link
                            href="/treatments"
                            className="inline-flex min-h-12 items-center
                                gap-3 rounded-full border border-cream/40
                                px-6 py-3 text-sm font-semibold
                                hover:bg-cream/10"
                        >
                            Explore treatments

                            <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4"
                            />
                        </Link>

                    </div>

                </div>

            </section>

        </div>
    );
}
