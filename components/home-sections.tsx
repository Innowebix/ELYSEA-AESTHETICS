import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

import { Flutes } from "@/components/flutes";
import { CLINIC, HOURS_GROUPS } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { getInsightSummaries } from "@/lib/insights";
import { TREATMENT_STATS } from "@/lib/treatments";

const container = "mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16";

const heading =
    "font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]";

const textLink =
    "inline-flex min-h-11 items-center text-[15px] font-semibold underline decoration-plum/35 underline-offset-[6px] transition-colors hover:text-wine hover:decoration-wine";

export function HomeClinic() {
    return (
        <section
            aria-labelledby="clinic-heading"
            className="bg-porcelain py-16 text-plum sm:py-24 lg:py-28"
        >
            <div className={container}>
                <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] bg-sand lg:col-span-6 lg:aspect-[4/5]">
                        <Flutes
                            mode="scroll"
                            ribs={9}
                            src={CLINIC_MEDIA.receptionPortrait}
                            alt={`The reception desk at ${CLINIC.name}`}
                            sizes="(min-width: 1024px) 48vw, 100vw"
                        />
                    </div>

                    <div className="flex flex-col justify-between gap-10 lg:col-span-6">
                        <div>
                            <h2 id="clinic-heading" className={heading}>
                                Inside the clinic
                            </h2>
                            <p className="mt-4 max-w-md text-base leading-relaxed text-plum/80">
                                You&apos;ll find us beside Jhulelal Hospital at
                                Zadeshwar Chowkdi. Check in at this desk when you
                                arrive.
                            </p>
                            <Link href="/our-clinic" className={`${textLink} mt-4`}>
                                See more photos
                            </Link>
                        </div>

                        <div className="relative hidden aspect-[3/2] overflow-hidden rounded-[28px] bg-sand lg:block">
                            <Image
                                src={CLINIC_MEDIA.logoWall}
                                alt="The Elysèa emblem on the clinic's ribbed white wall"
                                fill
                                sizes="48vw"
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>

                <dl className="mt-12 grid gap-x-12 border-t border-plum/20 sm:grid-cols-3">
                    <div className="py-6">
                        <dt className="text-sm text-plum/75">Address</dt>
                        <dd className="mt-2 max-w-xs leading-relaxed">
                            {CLINIC.address1}
                            <br />
                            <a
                                href={CLINIC.mapsDirectionsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={textLink}
                            >
                                Get directions
                            </a>
                        </dd>
                    </div>
                    <div className="border-t border-plum/20 py-6 sm:border-t-0">
                        <dt className="text-sm text-plum/75">Opening hours</dt>
                        <dd className="mt-2 space-y-1">
                            {HOURS_GROUPS.map((row) => (
                                <p key={row.label}>
                                    {row.label}
                                    <span className="block font-semibold">{row.time}</span>
                                </p>
                            ))}
                        </dd>
                    </div>
                    <div className="border-t border-plum/20 py-6 sm:border-t-0">
                        <dt className="text-sm text-plum/75">Phone and WhatsApp</dt>
                        <dd className="mt-1">
                            <a href={CLINIC.phoneHref} className={textLink}>
                                {CLINIC.phone}
                            </a>
                        </dd>
                    </div>
                </dl>
            </div>
        </section>
    );
}

export function HomeFaq() {
    const questions = [
        {
            question: "What services are available?",
            answer: `Our clinic lists ${TREATMENT_STATS.serviceCount} services across skin, cosmetic procedures, medical facials, hair, laser and minor procedures.`,
        },
        {
            question: "How can I enquire about a treatment?",
            answer: `Contact our clinic by phone or WhatsApp at ${CLINIC.phone} for treatment information and availability.`,
        },
        {
            question: "Where can I find treatment prices?",
            answer: "Treatment prices are not listed on our website. Please contact the clinic directly for current pricing information.",
        },
    ];

    return (
        <section
            aria-labelledby="faq-title"
            className="bg-cream py-16 text-plum sm:py-24 lg:py-28"
        >
            <div className={`${container} grid gap-8 lg:grid-cols-12 lg:gap-16`}>
                <div className="lg:col-span-5">
                    <h2 id="faq-title" className={heading}>
                        Common questions
                    </h2>
                    <Link href="/faq" className={`${textLink} mt-4`}>
                        Read all questions
                    </Link>

                    <h3 className="mt-8 text-[15px] font-semibold lg:mt-12">
                        Guides for your first visit
                    </h3>
                    <ul className="mt-2">
                        {getInsightSummaries().map((guide) => (
                            <li key={guide.slug}>
                                <Link
                                    href={`/insights/${guide.slug}`}
                                    className="inline-flex min-h-11 items-center text-base text-plum/85 underline decoration-plum/25 underline-offset-[6px] transition-colors hover:text-wine hover:decoration-wine"
                                >
                                    {guide.title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="self-start border-b border-plum/15 lg:col-span-7">
                    {questions.map((item) => (
                        <details key={item.question} className="group border-t border-plum/15">
                            <summary className="flex min-h-[76px] cursor-pointer list-none items-center justify-between gap-5 py-4 font-display text-xl font-medium tracking-[-0.02em] transition-colors hover:text-wine sm:text-2xl [&::-webkit-details-marker]:hidden">
                                {item.question}
                                <Plus
                                    aria-hidden="true"
                                    className="h-6 w-6 shrink-0 transition-transform duration-300 group-open:rotate-45"
                                />
                            </summary>
                            <p className="max-w-[65ch] pb-7 text-base leading-relaxed text-plum/85">
                                {item.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
