"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    BookOpen,
    Search,
    SearchX,
} from "lucide-react";
import type { InsightSummary } from "@/lib/insights";

interface Props {
    articles: readonly InsightSummary[];
}

export default function InsightsDirectory({ articles }: Props) {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");

    const categories = Array.from(
        new Set(articles.map((article) => article.category))
    );

    const search = query.trim().toLowerCase();

    const results = articles.filter((article) => {
        const matchesCategory =
            !category || article.category === category;

        const searchableText =
            `${article.title} ${article.excerpt} ${article.category}`.toLowerCase();

        return (
            matchesCategory &&
            searchableText.includes(search)
        );
    });

    function resetFilters() {
        setQuery("");
        setCategory("");
    }

    return (
        <section
            aria-label="Insights directory"
            className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12"
        >
            <div className="rounded-[28px] border border-plum/10 bg-cream p-6 sm:p-8">
                <label
                    htmlFor="insight-search"
                    className="mb-3 block text-sm font-semibold text-plum"
                >
                    Explore our insights
                </label>

                <div className="relative">
                    <Search
                        aria-hidden="true"
                        className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-plum/60"
                    />

                    <input
                        id="insight-search"
                        type="search"
                        value={query}
                        onChange={(event) =>
                            setQuery(event.target.value)
                        }
                        placeholder="Search articles..."
                        className="h-14 w-full rounded-full border border-plum/15 bg-porcelain pl-14 pr-5 text-base text-plum outline-none focus:border-copper focus:ring-2 focus:ring-copper/30"
                    />
                </div>

                <div
                    role="group"
                    aria-label="Article categories"
                    className="mt-6 flex flex-wrap gap-2"
                >
                    {["", ...categories].map((item) => (
                        <button
                            key={item}
                            type="button"
                            aria-pressed={category === item}
                            onClick={() => setCategory(item)}
                            className={`min-h-11 rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
                                category === item
                                    ? "border-plum bg-plum text-cream"
                                    : "border-plum/15 text-plum hover:border-copper"
                            }`}
                        >
                            {item || "All articles"}
                        </button>
                    ))}
                </div>
            </div>

            <div className="my-8 flex items-center justify-between gap-4">
                <p role="status" className="text-sm text-plum/75">
                    {results.length}{" "}
                    {results.length === 1 ? "article" : "articles"} found
                </p>

                {(query || category) && (
                    <button
                        type="button"
                        onClick={resetFilters}
                        className="min-h-11 text-sm font-semibold text-plum underline underline-offset-4"
                    >
                        Reset filters
                    </button>
                )}
            </div>

            {results.length ? (
                <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {results.map((article) => (
                        <li key={article.slug}>
                            <article className="flex h-full flex-col rounded-[28px] border border-plum/10 bg-cream p-7 sm:p-9">
                                <div className="mb-8 flex items-center justify-between gap-4">
                                    <div className="grid h-14 w-14 place-items-center rounded-full bg-blush/60 text-plum">
                                        <BookOpen aria-hidden="true" className="h-6 w-6" />
                                    </div>

                                    <span className="text-xs font-semibold uppercase tracking-widest text-plum/70">
                                        {article.category}
                                    </span>
                                </div>

                                <h2 className="font-display text-3xl leading-tight text-plum">
                                    <Link href={`/insights/${article.slug}`}>
                                        {article.title}
                                    </Link>
                                </h2>

                                <p className="mb-8 mt-5 text-sm leading-relaxed text-plum/75">
                                    {article.excerpt}
                                </p>

                                <Link
                                    href={`/insights/${article.slug}`}
                                    aria-label={`Read ${article.title}`}
                                    className="mt-auto inline-flex min-h-12 items-center justify-between gap-4 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-cream hover:bg-ink"
                                >
                                    Read article
                                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                                </Link>
                            </article>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="rounded-[28px] border border-dashed border-plum/20 bg-cream px-6 py-16 text-center">
                    <SearchX
                        aria-hidden="true"
                        className="mx-auto mb-5 h-10 w-10 text-copper"
                    />

                    <h2 className="font-display text-3xl text-plum">
                        No matching articles
                    </h2>

                    <p className="mt-4 text-sm text-plum/75">
                        Try another search or reset your filters.
                    </p>

                    <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-6 min-h-12 rounded-full bg-plum px-7 py-3 text-sm font-semibold text-cream"
                    >
                        View all articles
                    </button>
                </div>
            )}
        </section>
    );
}
