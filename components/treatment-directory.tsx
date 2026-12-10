"use client";

import { useState } from "react";
import { Search, SearchX, X } from "lucide-react";
import TreatmentCard from "@/components/treatment-card";
import {
    TREATMENT_CATEGORIES,
    TREATMENT_STATS,
    searchTreatments,
} from "@/lib/treatments";

export default function TreatmentDirectory() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState("");

    const results = searchTreatments(
        query,
        category || undefined
    );

    const filters = [
        {
            name: "All Treatments",
            slug: "",
            serviceCount: TREATMENT_STATS.serviceCount,
        },
        ...TREATMENT_CATEGORIES,
    ];

    function resetFilters() {
        setQuery("");
        setCategory("");
    }

    return (
        <section
            aria-label="Treatment directory"
            className="relative mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:px-12"
        >
            <div className="rounded-[28px] border border-plum/10 bg-cream p-5 sm:p-8">
                <label
                    htmlFor="treatment-search"
                    className="mb-3 block text-sm font-semibold text-plum"
                >
                    Find a treatment
                </label>

                <div className="relative">
                    <Search
                        aria-hidden="true"
                        className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-plum/60"
                    />

                    <input
                        id="treatment-search"
                        type="text"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Search skin, hair, laser and more..."
                        className="h-14 w-full rounded-full border border-plum/15 bg-porcelain pl-14 pr-14 text-base text-plum outline-none placeholder:text-plum/50 focus:border-copper focus:ring-2 focus:ring-copper/30"
                    />

                    {query && (
                        <button
                            type="button"
                            aria-label="Clear treatment search"
                            onClick={() => setQuery("")}
                            className="absolute right-2 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full text-plum hover:bg-plum/10"
                        >
                            <X aria-hidden="true" className="h-5 w-5" />
                        </button>
                    )}
                </div>

                <div
                    role="group"
                    aria-label="Filter by treatment category"
                    className="mt-6 flex flex-wrap gap-2"
                >
                    {filters.map((filter) => (
                        <button
                            key={filter.slug}
                            type="button"
                            aria-pressed={category === filter.slug}
                            onClick={() => setCategory(filter.slug)}
                            className={`min-h-11 rounded-full border px-4 py-2.5 text-sm font-semibold motion-safe:transition-colors ${
                                category === filter.slug
                                    ? "border-plum bg-plum text-cream"
                                    : "border-plum/15 bg-transparent text-plum hover:border-copper"
                            }`}
                        >
                            {filter.name}
                            <span className="ml-2 text-xs opacity-80">
                                {filter.serviceCount}
                            </span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="my-8 flex flex-wrap items-center justify-between gap-4">
                <p
                    role="status"
                    className="text-sm font-medium text-plum/75"
                >
                    {results.length} {results.length === 1 ? "treatment" : "treatments"} found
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

            {results.length > 0 ? (
                <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                    {results.map((treatment) => (
                        <li key={treatment.id}>
                            <TreatmentCard treatment={treatment} />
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
                        No matching treatments
                    </h2>
                    <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-plum/75">
                        Try another search term or explore a different
                        treatment category.
                    </p>
                    <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-6 min-h-11 rounded-full bg-plum px-6 py-3 text-sm font-semibold text-cream"
                    >
                        View all treatments
                    </button>
                </div>
            )}
        </section>
    );
}
