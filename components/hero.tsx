import { CalendarDays, MapPin, Star } from "lucide-react";
import Link from "next/link";

import BookLink from "@/components/book-link";
import OpenStatus from "@/components/open-status";
import PhotoHero, { heroButton, heroLink } from "@/components/photo-hero";
import { CLINIC } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";

const fact =
    "inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline";

export default function Hero() {
    return (
        <PhotoHero
            id="home"
            full
            src={CLINIC_MEDIA.receptionWide}
            alt={`The reception at ${CLINIC.name}`}
            position="37% 40%"
            title={`Skin, hair & aesthetic clinic in ${CLINIC.city}`}
            footer={
                <div className="flex flex-wrap items-center gap-x-5 text-sm sm:gap-x-8 font-medium">
                    <OpenStatus />
                    <a
                        href={CLINIC.mapsDirectionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${fact} max-sm:hidden`}
                    >
                        <MapPin aria-hidden="true" className="h-4 w-4" />
                        Directions to Zadeshwar
                    </a>
                    {CLINIC.reviewVerifiedOn && (
                        <a
                            href={CLINIC.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={fact}
                        >
                            <Star aria-hidden="true" className="h-4 w-4 fill-current" />
                            {CLINIC.rating.toFixed(1)} on Google,{" "}
                            {CLINIC.googleReviewCount} reviews
                        </a>
                    )}
                </div>
            }
        >
            <p>
                See {CLINIC.doctor.name}, cosmetologist and trichologist with{" "}
                {CLINIC.doctor.experienceYears}+ years of experience, in Zadeshwar.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
                <BookLink className={heroButton}>
                    <CalendarDays aria-hidden="true" className="h-5 w-5" />
                    Request an appointment
                </BookLink>
                <Link href="/treatments" className={heroLink}>
                    See treatments
                </Link>
            </div>
        </PhotoHero>
    );
}
