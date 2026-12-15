import DoctorEditorial from "@/components/doctor-editorial";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowUpRight,
    MapPin,
    MessageCircle,
    Phone,
    Clock,
} from "lucide-react";
import { CLINIC, createWhatsAppUrl } from "@/lib/clinic";
import {
    TREATMENT_CATEGORIES,
    TREATMENT_STATS,
} from "@/lib/treatments";

const container = "mx-auto max-w-7xl px-5 sm:px-8 lg:px-12";

const primaryButton =
    "inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-ink";

const secondaryButton =
    "inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-plum/20 px-7 py-3.5 text-sm font-semibold text-plum transition-colors hover:border-copper";

interface HeadingProps {
    eyebrow: string;
    title: string;
    accent: string;
    description?: string;
}

function SectionHeading({
    eyebrow,
    title,
    accent,
    description,
}: HeadingProps) {
    return (
        <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-10 bg-copper" />
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum/75">
                    {eyebrow}
                </p>
            </div>

            <h2 className="font-display text-4xl leading-tight tracking-tight text-plum sm:text-5xl lg:text-6xl">
                {title}
                <span className="mt-1 block italic text-copper">
                    {accent}
                </span>
            </h2>

            {description && (
                <p className="mt-5 max-w-xl text-base leading-relaxed text-plum/75">
                    {description}
                </p>
            )}
        </div>
    );
}

export function HomeCategories() {
    return (
        <section className="bg-porcelain py-14 sm:py-20 lg:py-24">
            <div className={container}>
                <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
                    <SectionHeading
                        eyebrow="Our treatment collection"
                        title="Many possibilities."
                        accent="One place to begin."
                        description={`Explore ${TREATMENT_STATS.serviceCount} services across ${TREATMENT_STATS.categoryCount} treatment categories.`}
                    />

                    <Link href="/treatments" className={secondaryButton}>
                        View all treatments
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>

                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
                    {TREATMENT_CATEGORIES.map((category) => {
                        const Icon = category.icon;

                        return (
                            <li key={category.slug}>
                                <Link
                                    href={category.href}
                                    className="group flex h-full min-h-[250px] flex-col rounded-[28px] border border-plum/10 bg-cream p-7 transition-colors hover:border-copper/50 hover:bg-white sm:p-8"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="grid h-14 w-14 place-items-center rounded-full bg-blush/60 text-plum">
                                            <Icon aria-hidden="true" className="h-6 w-6" />
                                        </div>
                                        <span className="font-display text-xl text-plum/80">
                                            {category.number}
                                        </span>
                                    </div>

                                    <h3 className="mt-8 font-display text-3xl leading-tight text-plum">
                                        {category.name}
                                    </h3>

                                    <p className="mt-2 text-sm text-plum/70">
                                        {category.subtitle}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between pt-7">
                                        <span className="text-xs font-semibold uppercase tracking-widest text-plum/70">
                                            {category.serviceCount} services
                                        </span>
                                        <ArrowUpRight
                                            aria-hidden="true"
                                            className="h-5 w-5 text-copper motion-safe:transition-transform motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                                        />
                                    </div>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}

export function HomeDoctor() {
    return <DoctorEditorial />;
}

export function HomeFeaturedTreatments() {
    const featured = TREATMENT_CATEGORIES.flatMap(
        (category) => category.services.slice(0, 1)
    );

    return (
        <section className="bg-porcelain py-14 sm:py-20 lg:py-24">
            <div className={container}>
                <SectionHeading
                    eyebrow="Discover our services"
                    title="Explore the"
                    accent="possibilities."
                    description="Discover a selection of services from our treatment collection."
                />

                <ul className="mt-8 grid gap-4 md:grid-cols-2">
                    {featured.map((treatment) => (
                        <li key={treatment.id}>
                            <Link
                                href={treatment.href}
                                className="group flex h-full items-center justify-between gap-5 rounded-[24px] border border-plum/10 bg-cream p-6 transition-colors hover:border-copper/50 sm:p-8"
                            >
                                <div>
                                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-plum/70">
                                        {treatment.categoryName}
                                    </p>
                                    <h3 className="font-display text-2xl leading-tight text-plum sm:text-3xl">
                                        {treatment.name}
                                    </h3>
                                </div>

                                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-plum/15 text-copper transition-colors group-hover:bg-plum group-hover:text-cream">
                                    <ArrowUpRight aria-hidden="true" className="h-5 w-5" />
                                </span>
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="mt-10 text-center">
                    <Link href="/treatments" className={primaryButton}>
                        Explore all {TREATMENT_STATS.serviceCount} treatments
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export function HomeClinic() {
    return (
        <section className="relative overflow-hidden bg-cream py-14 sm:py-20 lg:py-24">
            <div className={container}>
                <div className="mb-8 flex flex-wrap items-end justify-between gap-6 sm:mb-10">
                    <SectionHeading
                        eyebrow={`Inside ${CLINIC.name}`}
                        title="A closer look."
                        accent="A warmer welcome."
                        description="Explore photographs of our clinic in Zadeshwar, Bharuch — calm spaces designed for unhurried care."
                    />

                    <Link href="/our-clinic" className={secondaryButton}>
                        Discover our clinic
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>

                <div className="grid gap-4 sm:gap-5 lg:grid-cols-12">
                    <figure className="group relative min-h-[300px] overflow-hidden rounded-[28px] bg-sand sm:min-h-[380px] lg:col-span-8 lg:min-h-[560px]">
                        <Image
                            src={CLINIC_MEDIA.receptionWide}
                            alt={`Reception area of ${CLINIC.name}`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 65vw"
                            className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/10 to-transparent" />
                        <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/70">
                                Space 01
                            </p>
                            <p className="mt-1 font-display text-2xl text-cream sm:text-3xl">
                                Our reception
                            </p>
                            <p className="mt-1 text-sm text-cream/80">
                                Zadeshwar, Bharuch · A quiet first impression
                            </p>
                        </figcaption>
                    </figure>

                    <div className="grid gap-4 sm:gap-5 lg:col-span-4 lg:grid-rows-2">
                        <figure className="group relative min-h-[220px] overflow-hidden rounded-[28px] bg-sand sm:min-h-[240px] lg:min-h-0">
                            <Image
                                src={CLINIC_MEDIA.logoWall}
                                alt={`Brand emblem displayed inside ${CLINIC.name}`}
                                fill
                                sizes="(max-width: 1024px) 100vw, 35vw"
                                className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-plum/50 to-transparent opacity-80" />
                            <figcaption className="absolute inset-x-0 bottom-0 p-5">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/70">
                                    Space 02
                                </p>
                                <p className="mt-1 font-display text-xl text-cream">
                                    The emblem wall
                                </p>
                            </figcaption>
                        </figure>

                        <figure className="group relative min-h-[220px] overflow-hidden rounded-[28px] bg-sand sm:min-h-[240px] lg:min-h-0">
                            <Image
                                src={CLINIC_MEDIA.receptionPortrait}
                                alt={`Clinic interior at ${CLINIC.name}`}
                                fill
                                sizes="(max-width: 1024px) 100vw, 35vw"
                                className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.04]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-plum/50 to-transparent opacity-80" />
                            <figcaption className="absolute inset-x-0 bottom-0 p-5">
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cream/70">
                                    Space 03
                                </p>
                                <p className="mt-1 font-display text-xl text-cream">
                                    Treatment rooms
                                </p>
                            </figcaption>
                        </figure>
                    </div>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    <div className="rounded-[20px] border border-plum/10 bg-porcelain/80 p-5">
                        <MapPin className="h-4 w-4 text-copper-text" aria-hidden="true" />
                        <p className="mt-3 text-sm font-semibold text-plum">Location</p>
                        <p className="mt-1 text-sm text-plum/70">{CLINIC.city}, Gujarat</p>
                    </div>
                    <div className="rounded-[20px] border border-plum/10 bg-porcelain/80 p-5">
                        <Clock className="h-4 w-4 text-copper-text" aria-hidden="true" />
                        <p className="mt-3 text-sm font-semibold text-plum">Visit</p>
                        <p className="mt-1 text-sm text-plum/70">By appointment · Enquire to schedule</p>
                    </div>
                    <div className="rounded-[20px] border border-plum/10 bg-porcelain/80 p-5">
                        <Phone className="h-4 w-4 text-copper-text" aria-hidden="true" />
                        <p className="mt-3 text-sm font-semibold text-plum">Reach us</p>
                        <p className="mt-1 text-sm text-plum/70">{CLINIC.phone}</p>
                    </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                    <Link href="/our-clinic" className={primaryButton}>
                        Clinic details
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                    <Link href="/contact" className={secondaryButton}>
                        Get directions
                    </Link>
                </div>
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
        <section className="bg-porcelain py-14 sm:py-20 lg:py-24">
            <div className={`${container} grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14`}>
                <div>
                    <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-copper-text">
                        05 / Clarity
                    </p>
                    <SectionHeading
                        eyebrow="Frequently asked questions"
                        title="A little clarity"
                        accent="before your visit."
                        description="Find helpful information about our services and treatment enquiries."
                    />

                    <Link
                        href="/faq"
                        className={`${secondaryButton} mt-8`}
                    >
                        View all FAQs
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                </div>

                <div className="divide-y divide-plum/10 overflow-hidden rounded-[28px] border border-plum/10 bg-cream">
                    {questions.map((item) => (
                        <details key={item.question} className="group p-6 sm:p-8">
                            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-5 font-display text-xl text-plum [&::-webkit-details-marker]:hidden">
                                {item.question}
                                <span aria-hidden="true" className="shrink-0 text-2xl text-copper group-open:rotate-45">
                                    +
                                </span>
                            </summary>

                            <p className="mt-5 text-sm leading-relaxed text-plum/75">
                                {item.answer}
                            </p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function HomeContact() {
    const whatsappUrl = createWhatsAppUrl(
        `Hello ${CLINIC.name}, I would like to enquire about your services.`
    );

    return (
        <section className="bg-porcelain px-5 pb-14 sm:px-8 sm:pb-20 lg:px-12">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-plum px-7 py-12 text-cream sm:px-14 sm:py-16">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full border border-cream/10"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-[460px] w-[460px] rounded-full border border-cream/10"
                />

                <div className="relative grid items-center gap-8 lg:grid-cols-2">
                    <div>
                        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-cream/65">
                            06 / Your next step
                        </p>

                        <h2 className="font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
                            Let&apos;s start with
                            <span className="block italic text-gild">
                                a conversation.
                            </span>
                        </h2>

                        <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/80">
                            Share what you need. The clinic will guide suitability, timing and next steps.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-cream px-6 py-3.5 text-sm font-semibold text-plum hover:bg-sand"
                            >
                                <MessageCircle aria-hidden="true" className="h-5 w-5" />
                                WhatsApp enquiry
                            </a>

                            <Link
                                href="/contact"
                                className="inline-flex min-h-12 items-center gap-3 rounded-full border border-cream/30 px-6 py-3.5 text-sm font-semibold text-cream hover:border-cream"
                            >
                                Contact us
                                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>

                    <div className="rounded-[24px] border border-cream/15 bg-white/5 p-7 sm:p-9">
                        <MapPin aria-hidden="true" className="mb-5 h-6 w-6 text-gild" />

                        <h3 className="font-display text-2xl">
                            {CLINIC.name}
                        </h3>

                        <address className="mt-4 text-sm not-italic leading-relaxed text-cream/80">
                            {CLINIC.fullAddress}
                        </address>

                        <a
                            href={CLINIC.phoneHref}
                            className="mt-6 flex items-center gap-3 text-sm font-semibold text-cream hover:underline"
                        >
                            <Phone aria-hidden="true" className="h-4 w-4" />
                            {CLINIC.phone}
                        </a>

                        <a
                            href={CLINIC.mapsDirectionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gild hover:underline"
                        >
                            Get directions
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
