"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
    ArrowUpRight,
    BookOpen,
    CalendarDays,
    Clock3,
    MapPin,
    MessageCircle,
    Phone,
    Plus,
    Search,
    SearchX,
    Sparkles,
    X,
} from "lucide-react";

import { CLINIC, HOURS_GROUPS, createWhatsAppUrl } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { FAQS, MEDICAL_DISCLAIMER } from "@/lib/clinic-content";

import styles from "./faq.module.css";

type Topic = "all" | "treatments" | "consultation" | "visit";

type QuestionMeta = {
    topic: Exclude<Topic, "all">;
    keywords: string;
    href: string;
    label: string;
};

const questionMetadata: Record<string, QuestionMeta> = {
    "What services are available at Elysèa?": {
        topic: "treatments",
        keywords:
            "services treatments skin hair acne laser facial pigmentation procedure",
        href: "/treatments",
        label: "Explore our treatments",
    },

    "Who is the doctor at Elysèa?": {
        topic: "consultation",
        keywords:
            "doctor cosmetologist trichologist qualification experience practitioner",
        href: "/about",
        label: "Meet your doctor",
    },

    "Where is Elysèa Aesthetic Clinic located?": {
        topic: "visit",
        keywords:
            "address directions location maps parking clinic bharuch zadeshwar",
        href: "/contact#visit",
        label: "Find our clinic",
    },

    "What are the clinic opening hours?": {
        topic: "visit",
        keywords:
            "hours timing timings open close sunday monday weekend schedule",
        href: "/contact#visit",
        label: "Plan your visit",
    },

    "How can I enquire about treatments?": {
        topic: "consultation",
        keywords:
            "appointment appointments book booking contact consultation whatsapp phone enquire",
        href: "/contact",
        label: "Contact our clinic",
    },

    "Where can I find treatment prices?": {
        topic: "treatments",
        keywords:
            "price prices pricing cost costs fee fees charges payment expensive how much",
        href: "/contact",
        label: "Enquire about pricing",
    },
    "How do I choose a skin clinic in Bharuch?": {
        topic: "consultation",
        keywords: "",
        href: "/insights/choosing-a-skin-clinic-bharuch",
        label: "Compare skin clinics",
    },
    "Which appointment should I request for hair fall?": {
        topic: "consultation",
        keywords: "",
        href: "/insights/first-hair-consultation-bharuch",
        label: "Prepare for a hair consultation",
    },
    "Can I ask about acne scars and pigmentation together?": {
        topic: "treatments",
        keywords: "",
        href: "/treatments/skin-concern",
        label: "Explore skin consultations",
    },
    "Is a WhatsApp enquiry a confirmed booking?": {
        topic: "consultation",
        keywords: "",
        href: "/contact#appointment",
        label: "Request an appointment",
    },
    "Where do I go if I am travelling from another city?": {
        topic: "visit",
        keywords: "",
        href: "/contact#travel",
        label: "Get directions to Bharuch",
    },
    "What should I check before booking return travel?": {
        topic: "visit",
        keywords: "",
        href: "/insights/visiting-bharuch-for-a-consultation",
        label: "Plan a trip to Bharuch",
    },
};

const questions = FAQS.map((item) => ({
    ...item,
    meta: questionMetadata[item.question] ?? {
        topic: "consultation",
        keywords: "",
        href: "/contact",
        label: "Contact our clinic",
    },
}));

const topics = [
    {
        id: "all",
        label: "All questions",
        icon: BookOpen,
    },
    {
        id: "treatments",
        label: "Treatments & pricing",
        icon: Sparkles,
    },
    {
        id: "consultation",
        label: "Consultations",
        icon: CalendarDays,
    },
    {
        id: "visit",
        label: "Visiting us",
        icon: MapPin,
    },
] as const;

const quickSearches = [
    { label: "Treatments", query: "services" },
    { label: "Appointments", query: "appointment" },
    { label: "Pricing", query: "pricing" },
    { label: "Opening hours", query: "hours" },
];

const whatsappUrl = createWhatsAppUrl(
    `Hello ${CLINIC.name}, I have a question about your clinic and services.`
);

const container =
    "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";


function normalize(value: string) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ");
}

export default function FaqExperience() {
    const [query, setQuery] = useState("");
    const [topic, setTopic] = useState<Topic>("all");

    const normalizedQuery = normalize(query).trim();

    const tokens = normalizedQuery
        .split(/\s+/)
        .filter(Boolean);

    const results = questions.filter((item) => {
        const matchesTopic =
            topic === "all" || item.meta.topic === topic;

        const searchable = normalize(
            `${item.question} ${item.answer} ${item.meta.keywords}`
        );

        const matchesQuery = tokens.every(
            (token) => searchable.includes(token)
        );

        return matchesTopic && matchesQuery;
    });

    function updateSearch(value: string) {
        setQuery(value);
        setTopic("all");
    }

    function resetSearch() {
        setQuery("");
        setTopic("all");
    }

    function goToQuestions() {
        document.getElementById("faq-heading")?.focus({
            preventScroll: true,
        });

        document.getElementById("faq")?.scrollIntoView({
            block: "start",
            behavior: "auto",
        });
    }

    function selectQuickSearch(value: string) {
        updateSearch(value);
        goToQuestions();
    }

    return (
        <div className="relative bg-porcelain text-plum">

            {/* 01 — Search-led editorial hero */}

            <header className={styles.hero}>

                <div className={`${container} relative`}>

                    <nav
                        aria-label="Breadcrumb"
                        className="flex items-center gap-3
                            text-xs font-medium text-cream/85"
                    >
                        <Link
                            href="/"
                            className="hover:text-gild"
                        >
                            Home
                        </Link>

                        <span aria-hidden="true">/</span>

                        <span aria-current="page">
                            FAQs
                        </span>
                    </nav>

                    <div className={styles.heroContent}>

                        <h1 className={styles.heroTitle}>
                            Common questions
                        </h1>

                        <p className={styles.heroDescription}>

                            Search for a topic, or browse the full list below.

                        </p>

                        {/* Search */}

                        <form
                            role="search"
                            aria-label="Search frequently asked questions"
                            className={styles.searchExperience}
                            onSubmit={(event) => {
                                event.preventDefault();
                                goToQuestions();
                            }}
                        >

                            <label
                                htmlFor="faq-search"
                                className="sr-only"
                            >
                                Search frequently asked questions
                            </label>

                            <div className={styles.searchBar}>

                                <Search
                                    aria-hidden="true"
                                    className="h-5 w-5 shrink-0
                                        text-wine sm:h-6 sm:w-6"
                                />

                                <input
                                    id="faq-search"
                                    type="search"
                                    value={query}
                                    autoComplete="off"
                                    onChange={(event) =>
                                        updateSearch(event.target.value)
                                    }
                                    placeholder="What would you like to know?"
                                    className={styles.searchInput}
                                />

                                {query && (
                                    <button
                                        type="button"
                                        aria-label="Clear search"
                                        onClick={resetSearch}
                                        className={styles.clearButton}
                                    >
                                        <X
                                            aria-hidden="true"
                                            className="h-5 w-5"
                                        />
                                    </button>
                                )}

                                <button
                                    type="submit"
                                    className={styles.searchButton}
                                    aria-label="View matching questions"
                                >

                                    <span className="hidden sm:inline">
                                        Find answers
                                    </span>

                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                    />

                                </button>

                            </div>

                            <p className="mt-3 text-xs
                                leading-relaxed text-cream/80">

                                Search our {FAQS.length} frequently
                                asked questions.

                            </p>

                        </form>

                        {/* Quick discovery */}

                        <div className={styles.quickSearches}>

                            {quickSearches.map((item) => (

                                <button
                                    key={item.query}
                                    type="button"
                                    aria-pressed={
                                        query === item.query &&
                                        topic === "all"
                                    }
                                    onClick={() =>
                                        selectQuickSearch(item.query)
                                    }
                                    className={styles.quickSearch}
                                >

                                    {item.label}

                                </button>

                            ))}

                        </div>

                    </div>

                </div>

            </header>

            {/* 02 — Interactive knowledge experience */}

            <section
                id="faq"
                aria-labelledby="faq-heading"
                className="scroll-mt-28 py-16 sm:py-24 lg:py-28"
            >

                <div className={container}>

                    <div className="grid items-end gap-6
                        lg:grid-cols-12">

                        <div className="lg:col-span-8">

                            <h2
                                id="faq-heading" tabIndex={-1}
                                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                            >
                                Browse by topic
                            </h2>

                        </div>

                        <p className="max-w-sm text-sm
                            leading-[1.85] text-plum/80
                            lg:col-span-4 lg:justify-self-end">

                            Pick a topic to narrow the list.

                        </p>

                    </div>

                    {/* Topic selector */}

                    <div
                        role="group"
                        aria-label="Filter questions by topic"
                        className={styles.topicNavigation}
                    >

                        {topics.map((item) => {

                            const Icon = item.icon;

                            const isActive = topic === item.id;

                            const count =
                                item.id === "all"
                                    ? questions.length
                                    : questions.filter(
                                        (question) =>
                                            question.meta.topic === item.id
                                    ).length;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    aria-pressed={isActive}
                                    onClick={() => {
                                        setTopic(item.id);
                                        setQuery("");
                                    }}
                                    className={`${styles.topicButton}
                                        ${
                                            isActive
                                                ? styles.activeTopic
                                                : ""
                                        }`}
                                >

                                    <Icon
                                        aria-hidden="true"
                                        className="h-5 w-5 shrink-0"
                                    />

                                    <span className="min-w-0 flex-1">

                                        {item.label}

                                    </span>

                                    <span className={styles.topicCount}>
                                        {count}
                                    </span>

                                </button>
                            );
                        })}

                    </div>

                    {/* Search result status */}

                    <div className="mb-6 mt-8 flex flex-wrap
                        items-center justify-between gap-4">

                        <p
                            role="status"
                            aria-live="polite"
                            className="text-sm font-medium
                                text-plum/80"
                        >

                            {results.length}
                            {" "}
                            {results.length === 1
                                ? "question"
                                : "questions"}

                            {normalizedQuery
                                ? ` matching "${query.trim()}"`
                                : " to explore"}

                        </p>

                        {(query || topic !== "all") && (

                            <button
                                type="button"
                                onClick={resetSearch}
                                className="inline-flex min-h-11
                                    items-center gap-2 text-xs
                                    font-semibold text-wine
                                    underline underline-offset-4"
                            >

                                <X
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                                Clear filters

                            </button>

                        )}

                    </div>

                    <div className={styles.knowledgeLayout}>

                        {/* FAQ panels */}

                        <div className="min-w-0">

                            {results.length > 0 ? (

                                <div className="space-y-3">

                                    {results.map((item) => (

                                        <details
                                            key={item.question}
                                            name="elysea-faq"
                                            className={styles.questionPanel}
                                        >

                                            <summary
                                                className={styles.questionSummary}
                                            >

                                                <div className="min-w-0">

                                                    <span
                                                        className={styles.questionTopic}
                                                    >

                                                        {topics.find(
                                                            (entry) =>
                                                                entry.id ===
                                                                item.meta.topic
                                                        )?.label}

                                                    </span>

                                                    <span
                                                        className={styles.questionTitle}
                                                    >

                                                        {item.question}

                                                    </span>

                                                </div>

                                                <span
                                                    aria-hidden="true"
                                                    className={styles.questionIcon}
                                                >

                                                    <Plus className="h-5 w-5" />

                                                </span>

                                            </summary>

                                            <div
                                                className={styles.answerBody}
                                            >

                                                <p>{item.answer}</p>

                                                <Link
                                                    href={item.meta.href}
                                                    className={styles.answerLink}
                                                >

                                                    {item.meta.label}

                                                    <ArrowUpRight
                                                        aria-hidden="true"
                                                        className="h-4 w-4"
                                                    />

                                                </Link>

                                            </div>

                                        </details>

                                    ))}

                                </div>

                            ) : (

                                <div className={styles.emptyState}>

                                    <span className={styles.emptyIcon}>

                                        <SearchX
                                            aria-hidden="true"
                                            className="h-7 w-7"
                                        />

                                    </span>

                                    <h3 className="mt-6 font-display
                                        text-3xl sm:text-4xl">

                                        No questions match that search

                                    </h3>

                                    <p className="mx-auto mt-4
                                        max-w-sm text-sm
                                        leading-[1.85] text-plum/80">

                                        Try a shorter phrase such as “price” or “hours”, or ask the clinic directly.

                                    </p>

                                    <div className="mt-7 flex flex-wrap
                                        justify-center gap-3">

                                        <button
                                            type="button"
                                            onClick={resetSearch}
                                            className="min-h-12
                                                rounded-full bg-plum
                                                px-6 py-3 text-sm
                                                font-semibold text-cream"
                                        >
                                            Show all questions
                                        </button>

                                        <Link
                                            href="/contact"
                                            className="inline-flex
                                                min-h-12 items-center
                                                rounded-full border
                                                border-plum/25 px-6
                                                py-3 text-sm font-semibold"
                                        >
                                            Contact us
                                        </Link>

                                    </div>

                                </div>

                            )}

                        </div>

                        {/* Personal assistance concierge */}

                        <aside
                            aria-label="Personal assistance"
                            className={styles.assistance}
                        >

                            <div className={styles.assistancePanel}>

                                <div className={styles.assistancePhoto}>

                                    <Image
                                        src={CLINIC_MEDIA.receptionPortrait}
                                        alt="Reception at Elysèa Aesthetic Clinic"
                                        fill
                                        sizes="(min-width:1024px) 32vw, 100vw"
                                        className={styles.assistanceImage}
                                    />

                                    <div
                                        aria-hidden="true"
                                        className={styles.assistanceLighting}
                                    />

                                </div>

                                <div className={styles.assistanceContent}>

                                    <h2 className="font-display text-3xl font-medium leading-tight tracking-tight">
                                        Ask the clinic
                                    </h2>

                                    <p className="mt-4 text-sm
                                        leading-[1.85] text-cream/85">

                                        If your question isn&apos;t here, message or call
                                        and the clinic will answer it directly.

                                    </p>

                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-7 flex min-h-12
                                            items-center justify-center
                                            gap-3 rounded-full bg-cream
                                            px-4 py-3 text-sm
                                            font-semibold text-plum
                                            transition-colors
                                            hover:bg-sand"
                                    >

                                        <MessageCircle
                                            aria-hidden="true"
                                            className="h-4 w-4"
                                        />

                                        WhatsApp enquiry

                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="h-4 w-4"
                                        />

                                    </a>

                                    <a
                                        href={CLINIC.phoneHref}
                                        className="mt-3 flex min-h-12
                                            items-center justify-center
                                            gap-3 rounded-full border
                                            border-cream/35 px-4 py-3
                                            text-sm font-semibold
                                            transition-colors
                                            hover:bg-cream/10"
                                    >

                                        <Phone
                                            aria-hidden="true"
                                            className="h-4 w-4"
                                        />

                                        {CLINIC.phone}

                                    </a>

                                    <div className="mt-7 border-t
                                        border-cream/20 pt-6">

                                        <div className="flex items-center
                                            gap-2 text-xs font-semibold">

                                            <Clock3
                                                aria-hidden="true"
                                                className="h-4 w-4 text-gild"
                                            />

                                            Clinic opening hours

                                        </div>

                                        <dl className="mt-4 space-y-3">

                                            {HOURS_GROUPS.map((item) => (

                                                <div
                                                    key={item.label}
                                                    className="flex flex-wrap
                                                        justify-between
                                                        gap-2 text-xs
                                                        leading-relaxed"
                                                >

                                                    <dt className="text-cream/80">
                                                        {item.label}
                                                    </dt>

                                                    <dd className="font-semibold">
                                                        {item.time}
                                                    </dd>

                                                </div>

                                            ))}

                                        </dl>

                                    </div>

                                </div>

                            </div>

                            <a
                                href={CLINIC.mapsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 flex min-h-11
                                    items-center justify-between
                                    gap-3 px-2 text-xs
                                    font-medium text-plum/80
                                    hover:text-wine"
                            >

                                Read our Google reviews

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                            </a>

                        </aside>

                    </div>

                </div>

            </section>

            {/* 03 — Continue your discovery */}

            <section
                aria-labelledby="discovery-title"
                className={styles.discovery}
            >

                <div className={container}>

                    <div className="mb-10 flex flex-wrap
                        items-end justify-between gap-6">

                        <div>

                            <h2
                                id="discovery-title"
                                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                            >
                                Before you book
                            </h2>

                        </div>

                    </div>

                    <div className={styles.discoveryGrid}>

                        <Link
                            href="/about"
                            className={styles.discoveryFeature}
                        >

                            <Image
                                src={CLINIC_MEDIA.doctorPortrait}
                                alt=""
                                fill
                                sizes="(min-width:768px) 50vw, 100vw"
                                className={styles.discoveryImage}
                            />

                            <div className={styles.discoveryLighting} />

                            <div className={styles.discoveryContent}>

                                <div>

                                    <h3 className="mt-3 font-display
                                        text-3xl sm:text-4xl">

                                        Meet the doctor

                                    </h3>

                                </div>

                                <span className={styles.discoveryArrow}>

                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                    />

                                </span>

                            </div>

                        </Link>

                        <Link
                            href="/our-clinic"
                            className={styles.discoveryFeature}
                        >

                            <Image
                                src={CLINIC_MEDIA.receptionWide}
                                alt=""
                                fill
                                sizes="(min-width:768px) 50vw, 100vw"
                                className={styles.discoveryImage}
                            />

                            <div className={styles.discoveryLighting} />

                            <div className={styles.discoveryContent}>

                                <div>

                                    <h3 className="mt-3 font-display
                                        text-3xl sm:text-4xl">

                                        See the clinic

                                    </h3>

                                </div>

                                <span className={styles.discoveryArrow}>

                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                    />

                                </span>

                            </div>

                        </Link>

                    </div>

                    <div className="mt-10 flex justify-center">

                        <Link
                            href="/treatments"
                            className="inline-flex min-h-12
                                items-center gap-4 rounded-full
                                border border-plum/25 px-7 py-3
                                text-sm font-semibold
                                transition-colors hover:bg-plum
                                hover:text-cream"
                        >

                            See all treatments

                            <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                        </Link>

                    </div>

                </div>

            </section>

            {/* 04 — Medical information note */}

            <section
                aria-labelledby="information-title"
                className="bg-porcelain py-12 sm:py-16"
            >

                <div className={container}>

                    <div className="mx-auto max-w-3xl">

                        <h2
                            id="information-title"
                            className="font-display text-xl
                                font-medium sm:text-2xl"
                        >

                            A note about this information.

                        </h2>

                        <div className="mt-4 space-y-3
                            text-xs leading-[1.9]
                            text-plum/80 sm:text-sm">

                            {MEDICAL_DISCLAIMER.paragraphs.map(
                                (paragraph) => (
                                    <p key={paragraph}>{paragraph}</p>
                                )
                            )}

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}
