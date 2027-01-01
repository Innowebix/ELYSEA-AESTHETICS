import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

import type { Treatment } from "@/lib/treatments";

/** Scannable list of treatments. The whole row opens the treatment page. */
export default function TreatmentRows({
    treatments,
}: {
    treatments: readonly Treatment[];
}) {
    return (
        <ul className="grid gap-x-12 border-b border-plum/15 md:grid-cols-2">
            {treatments.map((treatment) => (
                <li
                    key={treatment.id}
                    className="group relative flex min-h-[84px] items-center gap-3 border-t border-plum/15 transition-colors duration-300 hover:border-plum sm:min-h-[96px]"
                >
                    <h3 className="min-w-0 flex-1 font-display text-xl font-medium leading-snug tracking-[-0.02em] transition-colors duration-300 group-hover:text-wine sm:text-2xl">
                        <Link
                            href={treatment.href}
                            className="after:absolute after:inset-0"
                        >
                            {treatment.name}
                        </Link>
                    </h3>
                    <a
                        href={treatment.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask about ${treatment.name} on WhatsApp`}
                        className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full text-plum/75 transition-colors hover:bg-plum hover:text-cream"
                    >
                        <MessageCircle aria-hidden="true" className="h-5 w-5" />
                    </a>
                    <ArrowRight
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 transition-transform duration-300 motion-safe:group-hover:translate-x-1"
                    />
                </li>
            ))}
        </ul>
    );
}
