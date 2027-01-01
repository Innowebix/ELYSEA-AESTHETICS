"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowUpRight,
    Search,
    SearchX,
} from "lucide-react";

import type { InsightSummary } from "@/lib/insights";
import { GUIDE_MEDIA } from "@/lib/treatment-media";

import styles from "@/app/insights/journal.module.css";

interface Props {
    articles: readonly InsightSummary[];
}

export default function InsightsDirectory({ articles }: Props) {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");

    const categories = Array.from(
        new Set(articles.map((article) => article.category))
    );

    const normalizedQuery = query.trim().toLowerCase();

    const results = articles.filter((article) => {
        const searchable =
            `${article.title} ${article.excerpt} ${article.category}`
                .toLowerCase();

        return (
            (!category || article.category === category) &&
            searchable.includes(normalizedQuery)
        );
    });

    const [featured, ...remaining] = results;

    function resetFilters() {
        setQuery("");
        setCategory("");
    }

    return (
        <section
            id="journal"
            aria-labelledby="journal-heading"
            className="scroll-mt-28 bg-cream py-16 sm:py-24 lg:py-28"
        >

            <div className={styles.container}>

                <div className="mb-10 flex flex-wrap
                    items-end justify-between gap-6">

                    <div>

                        <h2
                            id="journal-heading"
                            className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                        >
                            All guides
                        </h2>

                    </div>

                    <p
                        role="status"
                        className="text-sm font-semibold text-plum/75"
                    >
                        {results.length}
                        {" "}
                        {results.length === 1 ? "guide" : "guides"}
                    </p>

                </div>

                {/* Search grows with the publication */}

                {articles.length > 1 && (

                    <div className={styles.filterBar}>

                        <div className="relative w-full sm:max-w-sm">

                            <label
                                htmlFor="insight-search"
                                className="sr-only"
                            >
                                Search guides
                            </label>

                            <Search
                                aria-hidden="true"
                                className="pointer-events-none absolute
                                    left-5 top-1/2 h-5 w-5
                                    -translate-y-1/2 text-wine"
                            />

                            <input
                                id="insight-search"
                                type="search"
                                value={query}
                                onChange={(event) =>
                                    setQuery(event.target.value)
                                }
                                placeholder="Search guides"
                                className="h-14 w-full rounded-full
                                    border border-plum/20 bg-porcelain
                                    pl-14 pr-5 text-base text-plum
                                    placeholder:text-plum/75"
                            />

                        </div>

                        {categories.length > 1 && (

                            <div
                                role="group"
                                aria-label="Article categories"
                                className="flex flex-wrap gap-2"
                            >

                                {["", ...categories].map((item) => (

                                    <button
                                        key={item}
                                        type="button"
                                        aria-pressed={category === item}
                                        onClick={() => setCategory(item)}
                                        className={`min-h-11 rounded-full
                                            border px-5 py-2 text-xs
                                            font-semibold transition-colors ${
                                                category === item
                                                    ? "border-plum bg-plum text-cream"
                                                    : "border-plum/20 hover:border-berry"
                                            }`}
                                    >
                                        {item || "All guides"}
                                    </button>

                                ))}

                            </div>

                        )}

                        {(query || category) && (

                            <button
                                type="button"
                                onClick={resetFilters}
                                className="min-h-11 text-xs
                                    font-semibold text-wine underline"
                            >
                                Reset filters
                            </button>

                        )}

                    </div>

                )}

                {featured ? (

                    <>

                        {/* Featured editorial spread */}

                        <article className={styles.featuredStory}>

                            <Link
                                href={`/insights/${featured.slug}`}
                                aria-label={`Read ${featured.title}`}
                                className={styles.featuredPhoto}
                            >

                                {featured.cover ? (

                                    <Image
                                        src={GUIDE_MEDIA[featured.cover].src}
                                        alt=""
                                        fill
                                        sizes="(min-width:1024px) 58vw, 100vw"
                                        className={styles.storyImage}
                                        style={{
                                            objectPosition:
                                                GUIDE_MEDIA[featured.cover].position,
                                        }}
                                    />

                                ) : (

                                    <div className={styles.artworkFallback}>
                                        <span>ELYSÈA</span>
                                        <p>Patient guides</p>
                                    </div>

                                )}

                                <span className={styles.photoArrow}>

                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-6 w-6"
                                    />

                                </span>

                            </Link>

                            <div className={styles.featuredContent}>

                                <p className={styles.eyebrow}>
                                    {featured.category}
                                </p>

                                <div className="my-6 h-px w-12 bg-berry" />

                                <h3 className={styles.featuredTitle}>

                                    <Link href={`/insights/${featured.slug}`}>
                                        {featured.title}
                                    </Link>

                                </h3>

                                <p className="mt-6 max-w-md text-[15px]
                                    leading-[1.9] text-plum/80">

                                    {featured.excerpt}

                                </p>

                                <Link
                                    href={`/insights/${featured.slug}`}
                                    className="mt-8 inline-flex min-h-12
                                        items-center gap-5 rounded-full
                                        bg-plum px-7 py-3 text-sm
                                        font-semibold text-cream
                                        transition-colors hover:bg-ink"
                                >
                                    Read the guide

                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                    />

                                </Link>

                            </div>

                        </article>

                        {/* Automatically expands as stories are published */}

                        {remaining.length > 0 && (

                            <div className="mt-16 border-t
                                border-plum/15 pt-12">

                                <h2 className="font-display text-4xl
                                    font-medium tracking-tight">

                                    More guides

                                </h2>

                                <ul className="mt-8 grid gap-5
                                    md:grid-cols-2 xl:grid-cols-3">

                                    {remaining.map((article) => (

                                        <li key={article.slug}>

                                            <Link
                                                href={`/insights/${article.slug}`}
                                                className={styles.storyTile}
                                            >

                                                <p className={styles.eyebrow}>
                                                    {article.category}
                                                </p>

                                                <h3 className="mt-6
                                                    font-display text-3xl
                                                    leading-tight">

                                                    {article.title}

                                                </h3>

                                                <p className="mt-4 text-sm
                                                    leading-[1.85] text-plum/80">

                                                    {article.excerpt}

                                                </p>

                                                <span className="mt-auto
                                                    flex items-center
                                                    justify-between pt-8
                                                    text-sm font-semibold">

                                                    Read the guide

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

                        )}

                    </>

                ) : (

                    <div className="border-y border-plum/15
                        py-16 text-center">

                        <SearchX
                            aria-hidden="true"
                            className="mx-auto h-10 w-10 text-wine"
                        />

                        <h3 className="mt-6 font-display text-3xl">
                            No guides match that search
                        </h3>

                        <p className="mt-4 text-sm text-plum/80">
                            Try a different word, or ask the clinic directly.
                        </p>

                        <button
                            type="button"
                            onClick={resetFilters}
                            className="mt-6 min-h-12 rounded-full
                                bg-plum px-6 py-3 text-sm
                                font-semibold text-cream"
                        >
                            Reset search
                        </button>

                    </div>

                )}

            </div>

        </section>
    );
}
