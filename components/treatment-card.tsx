import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Treatment } from "@/lib/treatments";

interface TreatmentCardProps {
    treatment: Treatment;
}

export default function TreatmentCard({
    treatment,
}: TreatmentCardProps) {
    return (
        <article className="group flex h-full flex-col rounded-[24px] border border-plum/10 bg-cream p-6 transition-colors hover:border-copper/40 sm:p-8">
            <div className="mb-8">
                <Link
                    href={`/treatments/${treatment.categorySlug}`}
                    className="inline-flex rounded-full border border-plum/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-plum/70 hover:border-copper"
                >
                    {treatment.categoryName}
                </Link>
            </div>

            <h2 className="mb-4 font-display text-2xl leading-tight text-plum sm:text-3xl">
                <Link href={treatment.href} className="hover:text-copper-text">
                    {treatment.name}
                </Link>
            </h2>

            <p className="mb-8 text-sm leading-relaxed text-plum/75">
                Explore treatment information and contact our
                clinic for suitability and availability.
            </p>

            <div className="mt-auto flex flex-col gap-3 border-t border-plum/10 pt-5">
                <Link
                    href={treatment.href}
                    aria-label={`View details for ${treatment.name}`}
                    className="inline-flex min-h-11 items-center justify-between gap-2 rounded-full bg-plum px-5 py-3 text-sm font-semibold text-cream hover:bg-ink"
                >
                    View treatment
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </Link>

                <a
                    href={treatment.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${treatment.name} on WhatsApp`}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-plum/15 px-5 py-3 text-sm font-semibold text-plum hover:border-copper"
                >
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    WhatsApp enquiry
                </a>
            </div>
        </article>
    );
}
