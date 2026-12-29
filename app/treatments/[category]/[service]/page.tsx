import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
    ArrowDown,
    ArrowLeft,
    ArrowUpRight,
    MessageCircle,
    Phone,
    Plus,
} from "lucide-react";

import JsonLd from "@/components/json-ld";
import { CONSULTATIONS } from "@/lib/consultations";
import { getPublishableTreatmentContent } from "@/lib/treatment-content";

import { CLINIC } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { TREATMENT_MEDIA } from "@/lib/treatment-media";
import { createPageMetadata } from "@/lib/seo";
import { getBreadcrumbSchema } from "@/lib/schema";

import {
    getTreatment,
    getTreatmentCategory,
    getTreatmentRouteParams,
    getRelatedTreatments,
    type TreatmentRouteParams,
} from "@/lib/treatments";

import styles from "./service.module.css";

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

    const reviewed = getPublishableTreatmentContent(treatment.id);
    const area = category === "hair" ? "Hair" : category === "cosmetic-procedures" ? "Skin" : "";
    const serviceName = area && /^(LED Light Therapy|PRP (?:&|And) GFC Therapy)$/i.test(treatment.name)
        ? `${treatment.name} for ${area}`
        : treatment.name;

    return createPageMetadata({
        title: reviewed?.seoTitle ?? `${serviceName} in ${CLINIC.city} | ${CLINIC.name}`,
        description: reviewed?.seoDescription ??
            `Enquire about ${serviceName} at ${CLINIC.name} in ${CLINIC.cityRegion}. Contact our clinic for information and availability.`,
        pathname: treatment.href,
    });
}

const container =
    "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";

const eyebrow =
    "text-[11px] font-semibold uppercase tracking-[0.20em] text-copper-text";

const consultationTopics = [
    {
        title: "Understanding your concerns.",
        description:
            "Discuss your individual concerns, relevant medical history and what you would like to achieve.",
    },
    {
        title: "Exploring suitability.",
        description:
            "Ask about suitable treatment options, alternatives, potential risks and realistic expectations.",
    },
    {
        title: "Planning your next step.",
        description:
            "Discuss preparation, aftercare, recovery considerations, availability and costs before making a decision.",
    },
];

const categoryQuestions: Readonly<Record<string, string>> = {
    "skin-concern":
        "How might my skin type, medical history and current skincare routine affect treatment suitability?",

    "cosmetic-procedures":
        "What should I understand about the procedure, available alternatives and possible side effects?",

    "medical-facials":
        "How can my skin sensitivity and current skincare products affect the choice of facial treatment?",

    hair:
        "Should the underlying cause of my hair or scalp concerns be assessed before choosing a treatment?",

    laser:
        "How might my skin type, treatment area and medical history affect laser treatment suitability?",

    "minor-procedures":
        "Is further examination or investigation needed before deciding whether a procedure is appropriate?",
};

export default async function TreatmentPage({
    params,
}: PageProps) {
    const { category: categorySlug, service } = await params;

    const category = getTreatmentCategory(categorySlug);
    const treatment = getTreatment(categorySlug, service);

    if (!category || !treatment) notFound();

    const media = TREATMENT_MEDIA[categorySlug];

    const related = getRelatedTreatments(
        categorySlug,
        service
    );

    const reviewed = getPublishableTreatmentContent(treatment.id);
    const consultation = CONSULTATIONS[treatment.id];
    const questions = reviewed?.faqs ?? [
        ...(consultation ? [{ question: consultation.question, answer: consultation.answer }] : []),
        {
            question: `Is ${treatment.name} suitable for me?`,
            answer:
                "Suitability is individual. Discuss your medical history, concerns, expectations and available alternatives with the treating professional before deciding to proceed.",
        },
        {
            question: "What should I discuss during my consultation?",
            answer:
                categoryQuestions[categorySlug] ??
                "Discuss your medical history, current concerns and treatment expectations with the clinician.",
        },
        {
            question: "What about recovery and aftercare?",
            answer:
                "Ask your treating professional about preparation, possible side effects, recovery considerations and any aftercare instructions relevant to the proposed treatment.",
        },
        {
            question: "How much does the treatment cost?",
            answer:
                "Please contact our clinic for current pricing and availability. Any proposed treatment plan and associated costs should be discussed before proceeding.",
        },
        {
            question: "How can I enquire about an appointment?",
            answer:
                "Contact the clinic through WhatsApp or telephone to enquire about consultation availability. An enquiry does not automatically confirm an appointment.",
        },
    ];

    return (
        <div className="relative bg-porcelain text-plum">

            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", pathname: "/" },
                    {
                        name: "Treatments",
                        pathname: "/treatments",
                    },
                    {
                        name: category.name,
                        pathname: category.href,
                    },
                    {
                        name: treatment.name,
                        pathname: treatment.href,
                    },
                ])}
            />

            {/* 01 — Layered cinematic treatment hero */}

            <header className={styles.heroShell}>

                <div className={container}>

                    <nav
                        aria-label="Breadcrumb"
                        className="mb-7 flex flex-wrap items-center
                            gap-x-3 gap-y-2 text-xs font-medium
                            leading-relaxed text-plum/75 sm:mb-9"
                    >
                        <Link
                            href="/"
                            className="hover:text-copper-text"
                        >
                            Home
                        </Link>

                        <span aria-hidden="true">/</span>

                        <Link
                            href="/treatments"
                            className="hover:text-copper-text"
                        >
                            Treatments
                        </Link>

                        <span aria-hidden="true">/</span>

                        <Link
                            href={category.href}
                            className="hover:text-copper-text"
                        >
                            {category.name}
                        </Link>

                        <span aria-hidden="true">/</span>

                        <span aria-current="page">
                            {treatment.name}
                        </span>
                    </nav>

                    <div className={styles.heroComposition}>

                        <figure className={styles.heroPhotograph}>

                            {media && (
                                <Image
                                    src={media.src}
                                    alt=""
                                    fill
                                    priority
                                    sizes="(min-width:1440px) 1312px, 100vw"
                                    className={styles.heroImage}
                                    style={{
                                        objectPosition:
                                            media.position,
                                    }}
                                />
                            )}

                            <div
                                aria-hidden="true"
                                className={styles.heroLighting}
                            />

                            <div className={styles.photoEdition}>

                                <span>
                                    Elysèa
                                </span>

                                <span>
                                    Collection {category.number}
                                </span>

                            </div>

                            <figcaption
                                className={styles.photoCaption}
                            >
                                {category.name} collection imagery
                            </figcaption>

                        </figure>

                        <div className={styles.editorialPanel}>

                            <div className={styles.panelContent}>

                                <Link
                                    href={category.href}
                                    className="inline-flex items-center
                                        gap-3 text-[11px] font-semibold
                                        uppercase tracking-[0.18em]
                                        text-copper-text"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="h-px w-8 bg-copper"
                                    />

                                    {category.subtitle}
                                </Link>

                                <h1 className={styles.heroTitle}>
                                    {treatment.name}
                                </h1>

                                <p className={styles.heroAccent}>
                                    Care, with consideration.
                                </p>

                                <p className={styles.heroDescription}>
                                    Explore this treatment at
                                    {" "}{CLINIC.name}{" "}
                                    and discuss your individual
                                    concerns, suitability and available
                                    options with our clinic.
                                </p>

                                <div className={styles.heroActions}>

                                    <a
                                        href={treatment.whatsappUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex min-h-12
                                            items-center justify-center gap-3
                                            rounded-full bg-plum px-6 py-3
                                            text-sm font-semibold text-cream
                                            transition-colors hover:bg-ink"
                                    >
                                        <MessageCircle
                                            aria-hidden="true"
                                            className="h-4 w-4"
                                        />

                                        Treatment enquiry

                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="h-4 w-4
                                                motion-safe:transition-transform
                                                motion-safe:group-hover:-translate-y-0.5
                                                motion-safe:group-hover:translate-x-0.5"
                                        />
                                    </a>

                                    <a
                                        href="#treatment-overview"
                                        className="group inline-flex min-h-11
                                            items-center gap-3 text-sm
                                            font-semibold text-plum
                                            hover:text-copper-text"
                                    >
                                        Discover more

                                        <ArrowDown
                                            aria-hidden="true"
                                            className="h-4 w-4
                                                motion-safe:transition-transform
                                                motion-safe:group-hover:translate-y-1"
                                        />
                                    </a>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Chapter navigation */}

                    <nav
                        aria-label="On this page"
                        className={styles.chapterNav}
                    >

                        <a href="#treatment-overview">
                            Treatment overview
                        </a>

                        <a href="#treatment-consultation">
                            Your consultation
                        </a>

                        <a href="#treatment-doctor">
                            Meet your doctor
                        </a>

                        <a href="#treatment-questions">
                            Questions to discuss
                        </a>

                    </nav>

                </div>

            </header>

            {/* 02 — Treatment information and enquiry rail */}

            <section
                id="treatment-overview"
                aria-labelledby="overview-title"
                className="scroll-mt-28 py-16 sm:py-24 lg:py-28"
            >

                <div className={`${container} grid items-start
                    gap-12 lg:grid-cols-12 lg:gap-16`}>

                    <div className="lg:col-span-8">

                        <div className="flex items-center gap-3">

                            <span className="h-px w-9 bg-copper" />

                            <p className={eyebrow}>
                                The treatment experience
                            </p>

                        </div>

                        <h2
                            id="overview-title"
                            className="mt-5 max-w-3xl font-display
                                text-[clamp(2.7rem,5vw,4.8rem)]
                                font-medium leading-[1.05]
                                tracking-[-0.045em]"
                        >
                            {reviewed ? treatment.name : consultation?.heading ?? "Your consultation"}
                        </h2>

                        <div className="mt-8 max-w-3xl space-y-5
                            text-[15px] leading-[1.9] text-plum/80">

                            {reviewed ? (
                                <>
                                    <p>{reviewed.overview}</p>
                                    {Object.entries({
                                        Suitability: reviewed.suitability,
                                        Procedure: reviewed.procedure,
                                        Considerations: reviewed.considerations,
                                        Recovery: reviewed.recovery,
                                        Aftercare: reviewed.aftercare,
                                    }).map(([title, items]) => items?.length ? (
                                        <div key={title}>
                                            <h3 className="font-semibold">{title}</h3>
                                            {items.map(item => <p key={item}>{item}</p>)}
                                        </div>
                                    ) : null)}
                                    <h3 className="font-semibold">References</h3>
                                    {reviewed.references?.map(source => (
                                        <a className="block underline" key={source.url} href={source.url}>
                                            {source.title}
                                        </a>
                                    ))}
                                    {reviewed.review && (
                                        <p>
                                            Reviewed by {reviewed.review.reviewer} on{" "}
                                            <time dateTime={reviewed.review.reviewedOn}>
                                                {reviewed.review.reviewedOn}
                                            </time>
                                        </p>
                                    )}
                                </>
                            ) : consultation && <p>{consultation.introduction}</p>}

                            <p>
                                Planning a visit to {CLINIC.city}? You can{" "}
                                <Link className="font-semibold underline underline-offset-4" href="/about">
                                    meet {CLINIC.doctor.name}
                                </Link>{" "}
                                or{" "}
                                <Link className="font-semibold underline underline-offset-4" href="/contact#appointment">
                                    request an appointment in Zadeshwar
                                </Link>.
                            </p>

                            <p>
                                Treatment decisions should take into
                                account your medical history, individual
                                needs, possible risks, alternatives and
                                realistic expectations.
                            </p>

                        </div>

                        {/* Consultation journey */}

                        <div
                            id="treatment-consultation"
                            className="mt-16 scroll-mt-28 border-t
                                border-plum/15 pt-10 sm:mt-20"
                        >

                            <p className={eyebrow}>
                                Your consultation
                            </p>

                            <h3 className="mt-4 font-display
                                text-3xl font-medium tracking-tight
                                sm:text-4xl">

                                A considered next step.

                            </h3>

                            <div className="mt-8 space-y-3">

                                {consultationTopics.map(
                                    (topic, index) => (

                                    <article
                                        key={topic.title}
                                        className="group grid
                                            grid-cols-[42px_1fr]
                                            gap-4 rounded-[20px]
                                            border border-plum/10
                                            bg-cream p-5
                                            transition-colors
                                            hover:border-copper/40
                                            sm:grid-cols-[68px_1fr]
                                            sm:gap-6 sm:p-7"
                                    >

                                        <span className="font-display
                                            text-3xl italic
                                            text-copper-text
                                            sm:text-4xl">

                                            {String(index + 1)
                                                .padStart(2, "0")}

                                        </span>

                                        <div>

                                            <h4 className="font-display
                                                text-2xl font-medium
                                                leading-tight">

                                                {topic.title}

                                            </h4>

                                            <p className="mt-3 max-w-xl
                                                text-sm leading-[1.85]
                                                text-plum/80">

                                                {topic.description}

                                            </p>

                                        </div>

                                    </article>
                                ))}

                            </div>

                        </div>

                    </div>

                    {/* Sticky consultation rail */}

                    <aside className="lg:sticky lg:top-28 lg:col-span-4">

                        <div className={styles.enquiryPanel}>

                            <div
                                aria-hidden="true"
                                className={styles.enquiryOrbit}
                            />

                            <div className="relative">

                                <p className="text-[10px] font-semibold
                                    uppercase tracking-[0.20em]
                                    text-gild">

                                    Personalised consultation

                                </p>

                                <h2 className="mt-5 font-display
                                    text-4xl font-medium
                                    leading-tight tracking-tight">

                                    It starts with
                                    <span className="block italic text-gild">
                                        a conversation.
                                    </span>

                                </h2>

                                <p className="mt-5 text-sm
                                    leading-[1.85] text-cream/85">

                                    Speak with our clinic about
                                    this treatment and available
                                    consultation appointments.

                                </p>

                                <div className="mt-8 border-y
                                    border-cream/15 py-5">

                                    <p className="text-[10px] uppercase
                                        tracking-widest text-cream/75">

                                        Your selected treatment

                                    </p>

                                    <p className="mt-2 font-display
                                        text-xl leading-tight">

                                        {treatment.name}

                                    </p>

                                </div>

                                <a
                                    href={treatment.whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-7 flex min-h-12
                                        items-center justify-center gap-3
                                        rounded-full bg-cream px-4 py-3
                                        text-sm font-semibold text-plum
                                        transition-colors hover:bg-sand"
                                >
                                    <MessageCircle
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                    />

                                    WhatsApp enquiry
                                </a>

                                <a
                                    href={CLINIC.phoneHref}
                                    className="mt-3 flex min-h-12
                                        items-center justify-center gap-3
                                        rounded-full border border-cream/30
                                        px-4 py-3 text-sm font-semibold
                                        transition-colors
                                        hover:bg-cream/10"
                                >
                                    <Phone
                                        aria-hidden="true"
                                        className="h-4 w-4"
                                    />

                                    Call the clinic
                                </a>

                                <p className="mt-6 text-center
                                    text-xs leading-relaxed
                                    text-cream/75">

                                    {CLINIC.cityRegion}

                                </p>

                            </div>

                        </div>

                        <p className="mt-4 text-center text-xs
                            leading-relaxed text-plum/75">

                            Treatment suitability and availability
                            are subject to consultation.

                        </p>

                    </aside>

                </div>

            </section>

            {/* 03 — Doctor editorial */}

            <section
                id="treatment-doctor"
                aria-labelledby="doctor-title"
                className="scroll-mt-28 overflow-hidden
                    border-y border-plum/10 bg-cream
                    py-16 sm:py-24 lg:py-28"
            >

                <div className={`${container} grid items-center
                    gap-10 lg:grid-cols-12 lg:gap-0`}>

                    <div className="relative lg:col-span-5">

                        <figure className={styles.doctorPhotograph}>

                            <Image
                                src={CLINIC_MEDIA.doctorPortrait}
                                alt={CLINIC.doctor.name}
                                fill
                                sizes="(min-width:1024px) 40vw, 100vw"
                                className="object-cover
                                    motion-safe:transition-transform
                                    motion-safe:duration-700
                                    motion-safe:hover:scale-[1.025]"
                            />

                        </figure>

                        <div className="mt-4 flex items-center
                            justify-between gap-4 text-[10px]
                            font-semibold uppercase
                            tracking-widest text-plum/75">

                            <span>Meet your doctor</span>

                            <span>ELYSÈA</span>

                        </div>

                    </div>

                    <div className="relative lg:col-span-7
                        lg:pl-16 xl:pl-24">

                        <span
                            aria-hidden="true"
                            className={styles.doctorWatermark}
                        >
                            ELYSÈA
                        </span>

                        <div className="relative">

                            <p className={eyebrow}>
                                The person behind your care
                            </p>

                            <h2
                                id="doctor-title"
                                className="mt-5 font-display
                                    text-[clamp(2.8rem,5vw,5rem)]
                                    font-medium leading-[1.03]
                                    tracking-[-0.045em]"
                            >
                                {CLINIC.doctor.nameParts.prefix}

                                <span className="block italic
                                    text-copper-text">

                                    {CLINIC.doctor.nameParts.suffix}

                                </span>

                            </h2>

                            <p className="mt-5 text-sm
                                font-semibold leading-relaxed">

                                {CLINIC.doctor.designation}

                            </p>

                            <p className="mt-2 text-sm
                                leading-relaxed text-plum/80">

                                {CLINIC.doctor.qualifications}
                                {" · "}
                                {CLINIC.doctor.additionalDesignations}

                            </p>

                            <div className="my-7 h-px max-w-md
                                bg-plum/15" />

                            <p className="max-w-lg text-[15px]
                                leading-[1.9] text-plum/80">

                                A personal consultation is an
                                opportunity to discuss your concerns,
                                learn about available treatment options
                                and ask questions before deciding
                                how to proceed.

                            </p>

                            <Link
                                href="/about"
                                className="group mt-8 inline-flex
                                    min-h-12 items-center gap-5
                                    rounded-full border border-plum/25
                                    px-6 py-3 text-sm font-semibold
                                    transition-colors
                                    hover:bg-plum hover:text-cream"
                            >

                                Discover our story

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4
                                        motion-safe:transition-transform
                                        motion-safe:group-hover:-translate-y-0.5
                                        motion-safe:group-hover:translate-x-0.5"
                                />

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

            {/* 04 — Consultation questions */}

            <section
                id="treatment-questions"
                aria-labelledby="questions-title"
                className="scroll-mt-28 py-16 sm:py-24 lg:py-32"
            >

                <div className={`${container} grid gap-12
                    lg:grid-cols-12 lg:gap-20`}>

                    <div className="lg:col-span-5">

                        <p className={eyebrow}>
                            Before your visit
                        </p>

                        <h2
                            id="questions-title"
                            className="mt-5 font-display
                                text-[clamp(2.7rem,5vw,4.8rem)]
                                font-medium leading-[1.05]
                                tracking-[-0.045em]"
                        >
                            A little more
                            <span className="block italic
                                text-copper-text">

                                clarity.

                            </span>
                        </h2>

                        <p className="mt-6 max-w-sm text-sm
                            leading-[1.85] text-plum/80">

                            Questions to help you prepare for
                            your consultation and discuss
                            your treatment options.

                        </p>

                        <Link
                            href="/faq"
                            className="mt-7 inline-flex min-h-11
                                items-center gap-3 text-sm
                                font-semibold text-copper-text"
                        >

                            Explore all FAQs

                            <ArrowUpRight
                                aria-hidden="true"
                                className="h-4 w-4"
                            />

                        </Link>

                    </div>

                    <div className="lg:col-span-7">

                        {questions.map((item) => (

                            <details
                                key={item.question}
                                className={styles.question}
                            >

                                <summary>

                                    <span>
                                        {item.question}
                                    </span>

                                    <span
                                        aria-hidden="true"
                                        className={styles.questionIcon}
                                    >
                                        <Plus className="h-5 w-5" />
                                    </span>

                                </summary>

                                <p>{item.answer}</p>

                            </details>

                        ))}

                    </div>

                </div>

            </section>

            {/* 05 — Related treatment discovery */}

            {related.length > 0 && (

                <section
                    aria-labelledby="related-title"
                    className="border-y border-plum/10
                        bg-cream py-16 sm:py-24"
                >

                    <div className={container}>

                        <div className="mb-10 flex flex-wrap
                            items-end justify-between gap-6">

                            <div>

                                <p className={eyebrow}>
                                    The {category.subtitle} collection
                                </p>

                                <h2
                                    id="related-title"
                                    className="mt-4 font-display
                                        text-[clamp(2.6rem,5vw,4.5rem)]
                                        font-medium leading-tight
                                        tracking-[-0.04em]"
                                >

                                    More to
                                    <span className="italic
                                        text-copper-text">

                                        {" "}discover.

                                    </span>

                                </h2>

                            </div>

                            <Link
                                href={category.href}
                                className="inline-flex min-h-11
                                    items-center gap-3 text-sm
                                    font-semibold text-copper-text"
                            >
                                <ArrowLeft
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                                Back to collection

                            </Link>

                        </div>

                        <ul className="grid gap-4 sm:grid-cols-2
                            lg:grid-cols-3">

                            {related.map((item, index) => (

                                <li key={item.id}>

                                    <Link
                                        href={item.href}
                                        className={`${styles.relatedTile}
                                            group relative flex
                                            min-h-[250px] flex-col
                                            justify-between overflow-hidden
                                            rounded-[24px] p-6 sm:p-8
                                            ${
                                                index === 0
                                                    ? "bg-plum text-cream"
                                                    : "border border-plum/15 bg-porcelain text-plum"
                                            }`}
                                    >

                                        <div
                                            aria-hidden="true"
                                            className={`${styles.relatedOrbit}
                                                ${
                                                    index === 0
                                                        ? "border-cream/10"
                                                        : "border-copper/15"
                                                }`}
                                        />

                                        <div className="relative">

                                            <p className={`text-[10px]
                                                font-semibold uppercase
                                                tracking-widest
                                                ${
                                                    index === 0
                                                        ? "text-gild"
                                                        : "text-copper-text"
                                                }`}>

                                                {category.name}

                                            </p>

                                            <h3 className="mt-6
                                                font-display text-3xl
                                                font-medium leading-tight
                                                tracking-tight">

                                                {item.name}

                                            </h3>

                                        </div>

                                        <div className="relative mt-10
                                            flex items-center
                                            justify-between gap-3">

                                            <span className="text-sm
                                                font-semibold">

                                                Discover treatment

                                            </span>

                                            <span className="grid
                                                h-11 w-11 shrink-0
                                                place-items-center
                                                rounded-full border
                                                border-current">

                                                <ArrowUpRight
                                                    aria-hidden="true"
                                                    className="h-5 w-5
                                                        motion-safe:transition-transform
                                                        motion-safe:group-hover:-translate-y-0.5
                                                        motion-safe:group-hover:translate-x-0.5"
                                                />

                                            </span>

                                        </div>

                                    </Link>

                                </li>

                            ))}

                        </ul>

                        <p className="mt-5 text-xs
                            leading-relaxed text-plum/75">

                            Other services in this collection
                            are provided for browsing and are
                            not individual treatment recommendations.

                        </p>

                    </div>

                </section>

            )}

            {/* 06 — Closing consultation experience */}

            <section
                aria-labelledby="closing-title"
                className={styles.closingSection}
            >

                <div className={styles.closingMedia}>

                    <Image
                        src={CLINIC_MEDIA.receptionWide}
                        alt=""
                        fill
                        sizes="(min-width:1024px) 65vw, 100vw"
                        className="object-cover"
                    />

                </div>

                <div
                    aria-hidden="true"
                    className={styles.closingLighting}
                />

                <div className={`${container} relative z-10`}>

                    <div className="max-w-2xl">

                        <p className="text-[11px] font-semibold
                            uppercase tracking-[0.22em] text-gild">

                            Your next chapter

                        </p>

                        <h2
                            id="closing-title"
                            className="mt-5 font-display
                                text-[clamp(3rem,6vw,5.8rem)]
                                font-medium leading-[1.04]
                                tracking-[-0.045em]"
                        >

                            Care begins
                            <span className="block italic text-gild">

                                with you.

                            </span>

                        </h2>

                        <p className="mt-6 max-w-md text-[15px]
                            leading-[1.85] text-cream/85">

                            Have questions about {treatment.name}?
                            Connect with our clinic to discuss
                            your concerns and consultation
                            availability.

                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">

                            <a
                                href={treatment.whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12
                                    items-center gap-3 rounded-full
                                    bg-cream px-6 py-3 text-sm
                                    font-semibold text-plum
                                    hover:bg-sand"
                            >

                                <MessageCircle
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                                Enquire on WhatsApp

                            </a>

                            <Link
                                href="/contact"
                                className="inline-flex min-h-12
                                    items-center gap-3 rounded-full
                                    border border-cream/40 px-6 py-3
                                    text-sm font-semibold
                                    hover:bg-cream/10"
                            >

                                Contact our clinic

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                            </Link>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
}
