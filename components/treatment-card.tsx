import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Treatment } from "@/lib/treatments";

interface TreatmentCardProps {
    treatment: Treatment;
}

export default function TreatmentCard({
    treatment,
}: TreatmentCardProps) {
    return (
        <article className="group flex h-full flex-col rounded-[24px] border border-plum/10 bg-cream p-6 motion-safe:transition-colors hover:border-copper/40 sm:p-8">
            <div className="mb-8 flex items-center justify-between gap-4">
                <span className="rounded-full border border-plum/10 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-plum/70">
                    {treatment.categoryName}
                </span>
                <ArrowUpRight
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0 text-copper"
                />
            </div>

            <h2 className="mb-4 font-display text-2xl leading-tight text-plum sm:text-3xl">
                {treatment.name}
            </h2>

            <p className="mb-8 text-sm leading-relaxed text-plum/75">
                Contact our clinic for treatment information,
                suitability and availability.
            </p>

            <div className="mt-auto border-t border-plum/10 pt-5">
                <a
                    href={treatment.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${treatment.name} on WhatsApp`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-plum motion-safe:transition-colors hover:bg-plum hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-copper"
                >
                    <MessageCircle
                        aria-hidden="true"
                        className="h-4 w-4"
                    />
                    Enquire now
                </a>
            </div>
        </article>
    );
}
