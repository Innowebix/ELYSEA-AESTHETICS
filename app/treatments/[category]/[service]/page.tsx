import EnquiryBand from "@/components/enquiry-band";
import { Flutes } from "@/components/flutes";
import TreatmentRows from "@/components/treatment-rows";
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
import { getBreadcrumbSchema, getTreatmentSchema } from "@/lib/schema";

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


const consultationTopics = [
    {
        title: "Understanding your concerns",
        description:
            "Discuss your individual concerns, relevant medical history and what you would like to achieve.",
    },
    {
        title: "Exploring suitability",
        description:
            "Ask about suitable treatment options, alternatives, potential risks and realistic expectations.",
    },
    {
        title: "Planning your next step",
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

            <JsonLd data={getTreatmentSchema(treatment)} />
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
                            className="hover:text-wine"
                        >
                            Home
                        </Link>

                        <span aria-hidden="true">/</span>

                        <Link
                            href="/treatments"
                            className="hover:text-wine"
                        >
                            Treatments
                        </Link>

                        <span aria-hidden="true">/</span>

                        <Link
                            href={category.href}
                            className="hover:text-wine"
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
                                <Flutes
                                    src={media.src}
                                    alt=""
                                    sizes="(min-width:1440px) 1312px, 100vw"
                                    position={media.position}
                                    ribs={12}
                                />
                            )}

                        </figure>

                        <div className={styles.editorialPanel}>

                            <div className={styles.panelContent}>

                                <h1 className={styles.heroTitle}>
                                    {treatment.name}
                                </h1>

                                <p className={styles.heroDescription}>
                                    Ask {CLINIC.doctor.name} whether {treatment.name} suits you, what it involves and which alternatives to consider.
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

                                        Ask about this treatment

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
                                            hover:text-wine"
                                    >
                                        What to know first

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

                        <h2
                            id="overview-title"
                            className="max-w-3xl font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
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

                            <h3 className="font-display text-3xl font-medium tracking-tight">

                                What to expect at your consultation

                            </h3>

                            <div className="mt-8 border-b border-plum/15">

                                {consultationTopics.map(
                                    (topic, index) => (

                                    <article
                                        key={topic.title}
                                        className="group grid grid-cols-[36px_1fr] gap-3 border-t border-plum/15 py-6 sm:grid-cols-[56px_1fr]"
                                    >

                                        <span className="font-display text-2xl text-wine">
                                            {index + 1}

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

                            <div className="relative">

                                <h2 className="font-display text-3xl font-medium leading-tight tracking-tight">
                                    Ask about {treatment.name}
                                </h2>

                                <p className="mt-5 text-sm
                                    leading-[1.85] text-cream/85">

                                    Find out whether it suits you, what it costs
                                    and when you can come in.

                                </p>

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

                    </div>

                    <div className="relative lg:col-span-7
                        lg:pl-16 xl:pl-24">

                        <div className="relative">

                            <h2
                                id="doctor-title"
                                className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                            >
                                {CLINIC.doctor.name}
                            </h2>

                            <p className="mt-5 text-sm
                                font-semibold leading-relaxed">

                                {CLINIC.doctor.designation}

                            </p>

                            <p className="mt-2 text-sm
                                leading-relaxed text-plum/80">

                                {CLINIC.doctor.qualifications}
                                {", "}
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

                                More about the doctor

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

                        <h2
                            id="questions-title"
                            className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                        >
                            Questions people ask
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
                                font-semibold text-wine"
                        >

                            Read all questions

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

                                <h2
                                    id="related-title"
                                    className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                                >
                                    Other {category.name.toLowerCase()} treatments
                                </h2>

                            </div>

                            <Link
                                href={category.href}
                                className="inline-flex min-h-11
                                    items-center gap-3 text-sm
                                    font-semibold text-wine"
                            >
                                <ArrowLeft
                                    aria-hidden="true"
                                    className="h-4 w-4"
                                />

                                All {category.name.toLowerCase()} treatments

                            </Link>

                        </div>

                        <TreatmentRows treatments={related} />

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

            <EnquiryBand topic={treatment.name} />

        </div>
    );
}
