"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowDown,
    ArrowUpRight,
    MessageCircle,
    Search,
    SearchX,
    X,
} from "lucide-react";

import {
    motion,
    useReducedMotion,
} from "framer-motion";

import {
    TREATMENT_CATEGORIES,
    TREATMENT_STATS,
    searchTreatments,
} from "@/lib/treatments";

import { TREATMENT_MEDIA } from "@/lib/treatment-media";
import { TREATMENT_EDITORIAL } from "@/lib/treatment-editorial";

const DEFAULT_CATEGORY = TREATMENT_CATEGORIES[0]?.slug ?? "";
const PAGE_SIZE = 12;

export default function TreatmentDirectory() {
    const reducedMotion = useReducedMotion();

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

    const activeMedia = activeCategory
        ? TREATMENT_MEDIA[activeCategory.slug]
        : undefined;

    const activeEditorial = activeCategory
        ? TREATMENT_EDITORIAL[activeCategory.slug]
        : undefined;

    const results = searchTreatments(
        query,
        category || undefined
    );

    const visibleResults = results.slice(0, visibleCount);

    const showCategoryFeature = Boolean(
        activeCategory && activeMedia && results.length
    );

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
            {/* Atmospheric background */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute
                    -right-40 -top-40 h-[550px] w-[550px]
                    rounded-full bg-blush/25 blur-[140px]"
            />

            <div className="relative mx-auto w-full
                max-w-[1440px] px-5 sm:px-10 lg:px-16">

                {/* 01 — Editorial introduction */}

                <div className="grid items-end gap-9
                    lg:grid-cols-12 lg:gap-16">

                    <div className="lg:col-span-7">

                        <div className="flex items-center gap-3">

                            <span className="h-px w-9 bg-copper" />

                            <p className="text-[11px] font-semibold
                                uppercase tracking-[0.22em]
                                text-copper-text">

                                Personalized discovery

                            </p>

                        </div>

                        <h2
                            id="directory-title"
                            className="mt-6 font-display
                                text-[clamp(2.8rem,5.5vw,5rem)]
                                font-medium leading-[1.02]
                                tracking-[-0.045em] text-plum"
                        >
                            Discover your

                            <span className="block italic
                                text-copper-text">

                                possibilities.

                            </span>
                        </h2>

                        <p className="mt-5 max-w-lg text-sm
                            leading-[1.85] text-plum/80
                            sm:text-[15px]">

                            Explore treatments by your individual
                            concerns, discover available options
                            and find the right starting point
                            for a consultation.

                        </p>

                    </div>

                    {/* Search experience */}

                    <div className="lg:col-span-5">

                        <label
                            htmlFor="treatment-search"
                            className="mb-3 block text-[11px]
                                font-semibold uppercase
                                tracking-[0.16em] text-plum/80"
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
                                    text-copper-text"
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
                                    focus:border-copper-text
                                    focus:outline-none
                                    focus:ring-2
                                    focus:ring-copper/20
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

                    {[...TREATMENT_CATEGORIES, {
                        name: "All treatments",
                        slug: "",
                        serviceCount: TREATMENT_STATS.serviceCount,
                    }].map((item) => {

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
                                    focus-visible:outline-copper-text
                                    ${
                                        isActive
                                            ? "text-cream"
                                            : "text-plum hover:bg-cream"
                                    }`}
                            >

                                {isActive && (
                                    <motion.span
                                        aria-hidden="true"
                                        layoutId={
                                            reducedMotion
                                                ? undefined
                                                : "discovery-category-active"
                                        }
                                        transition={
                                            reducedMotion
                                                ? { duration: 0 }
                                                : {
                                                    type: "spring",
                                                    stiffness: 380,
                                                    damping: 34,
                                                }
                                        }
                                        className="absolute inset-0
                                            -z-10 rounded-xl bg-plum"
                                    />
                                )}

                                <span className={`text-[10px]
                                    font-semibold tracking-widest
                                    ${
                                        isActive
                                            ? "text-gild"
                                            : "text-copper-text"
                                    }`}
                                >
                                    {String(
                                        item.serviceCount
                                    ).padStart(2, "0")}
                                    {" OPTIONS"}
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
                            rounded-full bg-copper" />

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
                                    : " to discover"}
                        </p>

                    </div>

                    {(query || category !== DEFAULT_CATEGORY) && (
                        <button
                            type="button"
                            onClick={resetDiscovery}
                            className="min-h-11 text-xs
                                font-semibold text-copper-text
                                underline underline-offset-4"
                        >
                            Reset discovery
                        </button>
                    )}

                </div>

                {/* 04 — Discovery gallery */}

                {results.length > 0 ? (
                    <div className={`grid items-start gap-6
                        lg:grid-cols-12 lg:gap-8`}>

                        {/* Dynamic photographic feature */}

                        {showCategoryFeature &&
                            activeCategory &&
                            activeMedia && (

                            <figure className="overflow-hidden
                                rounded-[24px] bg-cream
                                lg:col-span-4 xl:col-span-4">

                                <div className="relative
                                    aspect-[5/4] overflow-hidden
                                    bg-sand lg:aspect-[4/5]">

                                    <motion.div
                                        key={activeCategory.slug}
                                        initial={
                                            reducedMotion
                                                ? false
                                                : {
                                                    opacity: 0.6,
                                                    scale: 1.035,
                                                }
                                        }
                                        animate={{
                                            opacity: 1,
                                            scale: 1,
                                        }}
                                        transition={{
                                            duration: reducedMotion
                                                ? 0
                                                : 0.85,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="absolute inset-0"
                                    >
                                        <Image
                                            src={activeMedia.src}
                                            alt=""
                                            fill
                                            sizes="(min-width:1024px) 30vw, 100vw"
                                            className="object-cover"
                                            style={{
                                                objectPosition:
                                                    activeMedia.position ??
                                                    "center",
                                            }}
                                        />
                                    </motion.div>

                                    <div className="absolute inset-0
                                        bg-gradient-to-t
                                        from-ink/85 via-ink/15
                                        to-transparent" />

                                    <div className="absolute
                                        inset-x-6 bottom-7
                                        text-cream sm:inset-x-8">

                                        <p className="text-[10px]
                                            font-semibold uppercase
                                            tracking-[0.20em]
                                            text-cream/90">

                                            The collection /
                                            {" "}
                                            {activeCategory.number}

                                        </p>

                                        <p className="mt-3
                                            font-display text-4xl
                                            leading-[1.05]
                                            tracking-tight
                                            sm:text-5xl">

                                            {activeCategory.name}

                                        </p>

                                        <p className="mt-3 text-xs
                                            font-medium text-cream/90">

                                            {activeCategory.serviceCount}
                                            {" "}available treatments

                                        </p>

                                    </div>

                                </div>

                                <figcaption className="p-6 sm:p-7">

                                    <p className="text-sm
                                        leading-[1.85] text-plum/80">

                                        {activeEditorial?.description ??
                                            activeCategory.subtitle}

                                    </p>

                                    <Link
                                        href={activeCategory.href}
                                        className="group mt-5
                                            inline-flex min-h-11
                                            items-center gap-3
                                            text-sm font-semibold
                                            text-copper-text"
                                    >
                                        Discover this category

                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="h-4 w-4
                                                motion-safe:transition-transform
                                                motion-safe:group-hover:-translate-y-1
                                                motion-safe:group-hover:translate-x-1"
                                        />

                                    </Link>

                                </figcaption>

                            </figure>
                        )}

                        {/* Treatment editorial tiles */}

                        <ul className={`grid gap-3
                            sm:grid-cols-2 sm:gap-4
                            ${
                                showCategoryFeature
                                    ? "lg:col-span-8"
                                    : "lg:col-span-12 lg:grid-cols-3"
                            }`}>

                            {visibleResults.map((treatment) => {

                                const treatmentCategory =
                                    TREATMENT_CATEGORIES.find(
                                        (item) =>
                                            item.slug ===
                                            treatment.categorySlug
                                    );

                                return (
                                    <li
                                        key={treatment.id}
                                        className="group relative
                                            flex min-h-[190px]
                                            flex-col justify-between
                                            overflow-hidden
                                            rounded-[20px]
                                            border border-plum/10
                                            bg-cream p-5 sm:p-7
                                            motion-safe:transition-all
                                            motion-safe:duration-300
                                            motion-safe:hover:-translate-y-1
                                            hover:border-copper/40
                                            hover:shadow-[0_14px_40px_rgba(58,36,48,0.06)]"
                                    >

                                        {/* Subtle decorative curve */}

                                        <span
                                            aria-hidden="true"
                                            className="pointer-events-none
                                                absolute -right-14
                                                -top-14 h-36 w-36
                                                rounded-full border
                                                border-copper/10
                                                motion-safe:transition-transform
                                                motion-safe:duration-700
                                                motion-safe:group-hover:scale-125"
                                        />

                                        <div className="relative">

                                            <p className="text-[10px]
                                                font-semibold uppercase
                                                tracking-[0.15em]
                                                text-copper-text">

                                                {treatmentCategory?.name ??
                                                    "Aesthetic care"}

                                            </p>

                                            <h3 className="mt-4
                                                font-display text-[25px]
                                                font-medium leading-[1.15]
                                                tracking-[-0.025em]
                                                text-plum sm:text-[28px]">

                                                <Link
                                                    href={treatment.href}
                                                    className="hover:text-copper-text
                                                        focus-visible:outline
                                                        focus-visible:outline-2
                                                        focus-visible:outline-offset-4
                                                        focus-visible:outline-copper-text"
                                                >
                                                    {treatment.name}
                                                </Link>

                                            </h3>

                                        </div>

                                        <div className="relative mt-7
                                            flex items-center
                                            justify-between gap-3
                                            border-t border-plum/10
                                            pt-4">

                                            <Link
                                                href={treatment.href}
                                                aria-label={`Explore ${treatment.name}`}
                                                className="inline-flex
                                                    min-h-11 items-center
                                                    gap-2 text-xs
                                                    font-semibold
                                                    text-plum
                                                    hover:text-copper-text"
                                            >

                                                Explore treatment

                                                <ArrowUpRight
                                                    aria-hidden="true"
                                                    className="h-4 w-4
                                                        motion-safe:transition-transform
                                                        motion-safe:group-hover:-translate-y-0.5
                                                        motion-safe:group-hover:translate-x-0.5"
                                                />

                                            </Link>

                                            <a
                                                href={treatment.whatsappUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Enquire about ${treatment.name} on WhatsApp`}
                                                title="WhatsApp enquiry"
                                                className="grid h-11 w-11
                                                    shrink-0
                                                    place-items-center
                                                    rounded-full border
                                                    border-plum/15
                                                    text-plum
                                                    transition-colors
                                                    hover:border-plum
                                                    hover:bg-plum
                                                    hover:text-cream"
                                            >

                                                <MessageCircle
                                                    aria-hidden="true"
                                                    className="h-[17px]
                                                        w-[17px]"
                                                />

                                            </a>

                                        </div>

                                    </li>
                                );
                            })}

                        </ul>

                    </div>
                ) : (

                    /* Empty search state */

                    <div className="rounded-[28px]
                        border border-plum/10 bg-cream
                        px-6 py-16 text-center sm:py-24">

                        <div className="mx-auto grid
                            h-16 w-16 place-items-center
                            rounded-full bg-porcelain
                            text-copper-text">

                            <SearchX
                                aria-hidden="true"
                                className="h-7 w-7"
                            />

                        </div>

                        <h3 className="mt-6 font-display
                            text-3xl text-plum sm:text-4xl">

                            Nothing quite like that.

                        </h3>

                        <p className="mx-auto mt-4 max-w-md
                            text-sm leading-relaxed text-plum/80">

                            Try a different search term or explore
                            another treatment category.

                        </p>

                        <button
                            type="button"
                            onClick={resetDiscovery}
                            className="mt-7 min-h-12
                                rounded-full bg-plum
                                px-7 py-3 text-sm font-semibold
                                text-cream hover:bg-ink"
                        >
                            Explore the collection
                        </button>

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

                                Discover more treatments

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
                                    text-copper-text"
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
