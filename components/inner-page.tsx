import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface PageIntroProps {
    breadcrumb: string;
    eyebrow: string;
    title: string;
    accent: string;
    description: string;
}

export function PageIntro({
    breadcrumb,
    eyebrow,
    title,
    accent,
    description,
}: PageIntroProps) {
    return (
        <header className="relative overflow-hidden bg-porcelain px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:px-12 lg:pt-48">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(228,179,164,0.25),transparent_60%)]" />

            <div className="relative mx-auto max-w-7xl">
                <nav
                    aria-label="Breadcrumb"
                    className="mb-10"
                >
                    <ol className="flex flex-wrap items-center gap-3 text-xs font-medium text-plum/75">
                        <li>
                            <Link href="/" className="hover:underline">
                                Home
                            </Link>
                        </li>
                        <li aria-hidden="true">/</li>
                        <li aria-current="page">{breadcrumb}</li>
                    </ol>
                </nav>

                <div className="grid items-end gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-8">
                        <div className="mb-6 flex items-center gap-3">
                            <span className="h-px w-10 bg-copper" />
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-plum/75">
                                {eyebrow}
                            </p>
                        </div>

                        <h1 className="font-display text-5xl leading-[1.08] tracking-tight text-plum sm:text-6xl lg:text-8xl">
                            {title}
                            <span className="mt-2 block italic text-copper">
                                {accent}
                            </span>
                        </h1>
                    </div>

                    <div className="border-l border-copper/40 pl-5 lg:col-span-4 lg:pl-7">
                        <p className="max-w-xl text-base leading-relaxed text-plum/75 sm:text-lg">
                            {description}
                        </p>
                    </div>
                </div>
            </div>
        </header>
    );
}

interface PageLinksProps {
    eyebrow?: string;
    title: string;
    description: string;
    primary: {
        label: string;
        href: string;
    };
    secondary?: {
        label: string;
        href: string;
    };
}

export function PageLinks({
    eyebrow = "Continue exploring",
    title,
    description,
    primary,
    secondary,
}: PageLinksProps) {
    return (
        <section className="bg-porcelain px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
            <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-plum px-7 py-14 text-cream sm:px-14 sm:py-20">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-cream/10"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-96 w-96 rounded-full border border-cream/10"
                />

                <div className="relative grid items-center gap-10 lg:grid-cols-12">
                    <div className="lg:col-span-7">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-cream/75">
                            {eyebrow}
                        </p>

                        <h2 className="font-display text-4xl leading-tight sm:text-5xl">
                            {title}
                        </h2>

                        <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/80">
                            {description}
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                        <Link
                            href={primary.href}
                            className="inline-flex min-h-12 w-full items-center justify-between gap-4 rounded-full bg-cream px-6 py-4 text-sm font-semibold text-plum transition-colors hover:bg-sand sm:max-w-xs"
                        >
                            {primary.label}
                            <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                        </Link>

                        {secondary && (
                            <Link
                                href={secondary.href}
                                className="inline-flex min-h-12 w-full items-center justify-between gap-4 rounded-full border border-cream/30 px-6 py-4 text-sm font-semibold text-cream transition-colors hover:border-cream sm:max-w-xs"
                            >
                                {secondary.label}
                                <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" />
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
