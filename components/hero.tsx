import Link from "next/link";
import { CalendarDays, MapPin, Star } from "lucide-react";

import BookLink from "@/components/book-link";
import { Flutes } from "@/components/flutes";
import OpenStatus from "@/components/open-status";
import { CLINIC } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";

export default function Hero() {
    return (
        <section
            id="home"
            className="ribbed relative flex flex-col bg-blush text-plum lg:min-h-[100svh]"
        >
            <div className="relative h-[34svh] min-h-[230px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[52%]">
                <Flutes
                    src={CLINIC_MEDIA.receptionWide}
                    alt={`The reception at ${CLINIC.name}`}
                    sizes="(min-width: 1024px) 94vw, 100vw"
                    position="42% center"
                />
            </div>

            <div className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-5 pb-8 pt-7 sm:px-10 lg:px-16 lg:pb-32 lg:pt-32">
                <div className="lg:w-[45%]">
                    <h1 className="font-display text-[clamp(2.2rem,11vw,2.75rem)] sm:text-[clamp(2.75rem,5.5vw,5.4rem)] font-medium leading-[1.01] tracking-[-0.04em]">
                        {/* Set lines keep the page still while the typeface loads. */}
                        <span className="block whitespace-nowrap sm:inline lg:block">
                            Skin, hair &amp;
                        </span>{" "}
                        <span className="block whitespace-nowrap sm:inline lg:block">
                            aesthetic clinic
                        </span>{" "}
                        <span className="block whitespace-nowrap sm:inline lg:block">
                            in {CLINIC.city}
                        </span>
                    </h1>

                    <p className="mt-4 max-w-md text-base leading-relaxed text-plum/85 lg:mt-7 lg:text-lg">
                        See {CLINIC.doctor.name}, cosmetologist and trichologist
                        with {CLINIC.doctor.experienceYears}+ years of experience,
                        in Zadeshwar.
                    </p>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-9">
                        <BookLink
                            className="inline-flex min-h-14 items-center justify-center whitespace-nowrap gap-3 rounded-full bg-plum px-7 text-[15px] font-semibold text-cream transition-colors duration-300 hover:bg-wine"
                        >
                            <CalendarDays aria-hidden="true" className="h-5 w-5" />
                            Request an appointment
                        </BookLink>
                        <Link
                            href="/treatments"
                            className="inline-flex min-h-14 items-center justify-center whitespace-nowrap rounded-full border border-plum/45 px-7 text-[15px] font-semibold transition-colors duration-300 hover:border-plum hover:bg-cream"
                        >
                            See treatments
                        </Link>
                    </div>
                </div>
            </div>

            <div className="relative border-t border-plum/20 lg:absolute lg:bottom-0 lg:left-0 lg:w-[48%] lg:pl-[max(0px,calc((100vw-1440px)/2))]">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-1 px-5 py-4 text-sm font-medium sm:px-10 lg:min-h-20 lg:pl-16 lg:pr-8">
                    <OpenStatus />
                    <a
                        href={CLINIC.mapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
                    >
                        <MapPin aria-hidden="true" className="h-4 w-4" />
                        Directions to Zadeshwar
                    </a>
                    {CLINIC.reviewVerifiedOn && (
                        <a
                            href={CLINIC.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline"
                        >
                            <Star aria-hidden="true" className="h-4 w-4 fill-current" />
                            {CLINIC.rating.toFixed(1)} on Google,{" "}
                            {CLINIC.googleReviewCount} reviews
                        </a>
                    )}
                </div>
            </div>
        </section>
    );
}
