"use client";

import { useState } from "react";

import {
    ArrowDown,
    ArrowUpRight,
    Search,
    SearchX,
    X,
} from "lucide-react";

import TreatmentRows from "@/components/treatment-rows";

import { CLINIC, createWhatsAppUrl } from "@/lib/clinic";
import {
    TREATMENT_CATEGORIES,
    TREATMENT_STATS,
    searchTreatments,
} from "@/lib/treatments";

/** An empty category lists every treatment. */
const DEFAULT_CATEGORY = "";
const PAGE_SIZE = 12;

export default function TreatmentDirectory() {
    const [query, setQuery] = useState("");
    const [category, setCategory] = useState<string>(
        DEFAULT_CATEGORY
    );
    const [visibleCount, setVisibleCount] = useState(
        PAGE_SIZE
    );

    const activeCategory = TREATMENT_CATEGORIES.find(
        (item) => item.slug === category
    );


    const results = searchTreatments(
        query,
        category || undefined
    );

    const visibleResults = results.slice(0, visibleCount);

    function selectCategory(slug: string) {
        setCategory(slug);
        setVisibleCount(PAGE_SIZE);
    }

    function updateSearch(value: string) {
        if (value.trim() && !query.trim()) {
            setCategory("");
        }

        setQuery(value);
        setVisibleCount(PAGE_SIZE);
    }

    function resetDiscovery() {
        setQuery("");
        setCategory(DEFAULT_CATEGORY);
        setVisibleCount(PAGE_SIZE);
    }

    function exploreAll() {
        setQuery("");
        setCategory("");
        setVisibleCount(PAGE_SIZE);
    }

    return (
        <section
            id="treatment-directory"
            aria-labelledby="directory-title"
            className="relative scroll-mt-28 overflow-hidden
                bg-porcelain py-20 sm:py-28 lg:py-32"
        >

            <div className="relative mx-auto w-full
                max-w-[1440px] px-5 sm:px-10 lg:px-16">

                {/* 01 — Editorial introduction */}

                <div className="grid items-end gap-9
                    lg:grid-cols-12 lg:gap-16">

                    <div className="lg:col-span-7">

                        <h2
                            id="directory-title"
                            className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                        >
                            Find a treatment
                        </h2>

                        <p className="mt-5 max-w-lg text-sm
                            leading-[1.85] text-plum/80
                            sm:text-[15px]">

                            Search by concern or treatment name, or filter
                            by area.

                        </p>

                    </div>

                    {/* Search experience */}

                    <div className="lg:col-span-5">

                        <label
                            htmlFor="treatment-search"
                            className="mb-3 block text-sm
                                font-semibold text-plum/80"
                        >
                            What are you looking for?
                        </label>

                        <div className="relative rounded-full
                            bg-cream shadow-sm">

                            <Search
                                aria-hidden="true"
                                className="pointer-events-none
                                    absolute left-5 top-1/2
                                    h-5 w-5 -translate-y-1/2
                                    text-wine"
                            />

                            <input
                                id="treatment-search"
                                type="search"
                                value={query}
                                onChange={(event) =>
                                    updateSearch(event.target.value)
                                }
                                placeholder="Try acne, pigmentation, hair..."
                                className="h-[60px] w-full
                                    appearance-none rounded-full
                                    border border-plum/15
                                    bg-transparent pl-14 pr-12
                                    text-sm text-plum
                                    placeholder:text-plum/70
                                    focus:border-wine
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-berry/20
                                    [&::-webkit-search-cancel-button]:appearance-none"
                            />

                            {query && (
                                <button
                                    type="button"
                                    aria-label="Clear search"
                                    onClick={() => updateSearch("")}
                                    className="absolute right-2
                                        top-1/2 grid h-11 w-11
                                        -translate-y-1/2
                                        place-items-center
                                        rounded-full
                                        hover:bg-plum/5"
                                >
                                    <X
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                    />
                                </button>
                            )}

                        </div>

                        <p className="mt-3 text-xs
                            leading-relaxed text-plum/75">

                            Search across {TREATMENT_STATS.serviceCount}
                            {" "}available treatments.

                        </p>

                    </div>
                </div>

                {/* 02 — Category navigation */}

                <div
                    role="group"
                    aria-label="Browse treatment categories"
                    className="mt-12 grid grid-cols-2
                        gap-x-3 gap-y-2 border-y border-plum/15
                        py-3 sm:grid-cols-3
                        lg:mt-16 lg:grid-cols-7"
                >

                    {[{
                        name: "All areas",
                        slug: "",
                        serviceCount: TREATMENT_STATS.serviceCount,
                    }, ...TREATMENT_CATEGORIES].map((item) => {

                        const isActive = category === item.slug;

                        return (
                            <button
                                key={item.slug}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() =>
                                    selectCategory(item.slug)
                                }
                                className={`group relative isolate
                                    flex min-h-[76px] flex-col
                                    items-start justify-center
                                    overflow-hidden rounded-xl
                                    px-4 py-3 text-left
                                    transition-colors
                                    focus-visible:outline
                                    focus-visible:outline-2
                                    focus-visible:outline-wine
                                    ${
                                        isActive
                                            ? "bg-plum text-cream"
                                            : "text-plum hover:bg-cream"
                                    }`}
                            >

                                <span className={`text-[13px]
                                    font-semibold
                                    ${
                                        isActive
                                            ? "text-gild"
                                            : "text-wine"
                                    }`}
                                >
                                    {item.serviceCount}
                                    {" treatments"}
                                </span>

                                <span className="mt-2 font-display
                                    text-lg font-medium leading-tight">

                                    {item.name}

                                </span>

                            </button>
                        );
                    })}

                </div>

                {/* 03 — Active collection information */}

                <div className="mb-6 mt-9 flex flex-wrap
                    items-center justify-between gap-4">

                    <div className="flex flex-wrap
                        items-center gap-3">

                        <span className="h-2 w-2
                            rounded-full bg-berry" />

                        <p
                            role="status"
                            className="text-sm font-medium
                                text-plum/80"
                        >
                            {results.length}
                            {" "}
                            {results.length === 1
                                ? "treatment"
                                : "treatments"}

                            {query
                                ? " matching your search"
                                : activeCategory
                                    ? ` in ${activeCategory.name}`
                                    : ""}
                        </p>

                    </div>

                    {(query || category !== DEFAULT_CATEGORY) && (
                        <button
                            type="button"
                            onClick={resetDiscovery}
                            className="min-h-11 text-xs
                                font-semibold text-wine
                                underline underline-offset-4"
                        >
                            Clear filters
                        </button>
                    )}

                </div>

                {/* 04 — Results */}

                {results.length > 0 ? (
                    <TreatmentRows treatments={visibleResults} />
                ) : (

                    /* Empty search state */

                    <div className="rounded-[28px]
                        border border-plum/10 bg-cream
                        px-6 py-16 text-center sm:py-24">

                        <div className="mx-auto grid
                            h-16 w-16 place-items-center
                            rounded-full bg-porcelain
                            text-wine">

                            <SearchX
                                aria-hidden="true"
                                className="h-7 w-7"
                            />

                        </div>

                        <h3 className="mt-6 font-display
                            text-3xl text-plum sm:text-4xl">

                            No treatments match that search

                        </h3>

                        <p className="mx-auto mt-4 max-w-md
                            text-sm leading-relaxed text-plum/80">

                            Try a shorter word, such as acne or laser, or
                            describe your concern to the clinic and they
                            will point you to the right treatment.

                        </p>

                        <button
                            type="button"
                            onClick={resetDiscovery}
                            className="mx-1.5 mt-7 min-h-12
                                rounded-full bg-plum
                                px-7 py-3 text-sm font-semibold
                                text-cream hover:bg-ink"
                        >
                            Show all treatments
                        </button>

                        <a
                            href={createWhatsAppUrl(
                                `Hello ${CLINIC.name}, I was looking for "${query.trim()}" on your website. Can you help with this?`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mx-1.5 mt-3 inline-flex min-h-12 items-center
                                rounded-full border border-plum/35 px-7 py-3
                                text-sm font-semibold hover:border-plum"
                        >
                            Ask on WhatsApp
                        </a>

                    </div>
                )}

                {/* 05 — Collection discovery actions */}

                {results.length > 0 && (
                    <div className="mt-10 flex flex-col
                        items-center gap-5 sm:mt-14">

                        {results.length > visibleCount && (
                            <button
                                type="button"
                                onClick={() =>
                                    setVisibleCount(
                                        (current) =>
                                            current + PAGE_SIZE
                                    )
                                }
                                className="group inline-flex
                                    min-h-12 items-center gap-5
                                    rounded-full border
                                    border-plum/20 bg-cream
                                    px-7 py-3 text-sm
                                    font-semibold text-plum
                                    transition-colors
                                    hover:bg-plum hover:text-cream"
                            >

                                Show more treatments

                                <ArrowDown
                                    aria-hidden="true"
                                    className="h-4 w-4
                                        motion-safe:transition-transform
                                        motion-safe:group-hover:translate-y-1"
                                />

                            </button>
                        )}

                        {(category || query) && (
                            <button
                                type="button"
                                onClick={exploreAll}
                                className="group inline-flex
                                    min-h-11 items-center gap-3
                                    text-sm font-semibold
                                    text-wine"
                            >
                                Explore all
                                {" "}
                                {TREATMENT_STATS.serviceCount}
                                {" "}treatments

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4
                                        motion-safe:transition-transform
                                        motion-safe:group-hover:-translate-y-1
                                        motion-safe:group-hover:translate-x-1"
                                />

                            </button>
                        )}

                        <p className="text-xs text-plum/75">

                            Showing {visibleResults.length}
                            {" "}of {results.length} treatments

                        </p>

                    </div>
                )}

            </div>

        </section>
    );
}
