import Image from "next/image";
import Link from "next/link";

import { CLINIC } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";

export default function DoctorEditorial() {
    const doctor = CLINIC.doctor;

    return (
        <section
            id="story"
            aria-labelledby="doctor-heading"
            className="bg-plum text-cream"
        >
            <div className="grid lg:min-h-[820px] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-auto">
                    <Image
                        src={CLINIC_MEDIA.doctorPortrait}
                        alt={doctor.name}
                        fill
                        sizes="(min-width: 1024px) 42vw, 100vw"
                        className="object-cover object-[center_14%]"
                    />
                </div>

                <div className="flex flex-col justify-center px-5 py-12 sm:px-10 sm:py-16 lg:max-w-[820px] lg:px-20 lg:py-24 xl:px-28">
                    <h2
                        id="doctor-heading"
                        className="font-display text-[clamp(2.5rem,5vw,4.6rem)] font-medium leading-[1.03] tracking-[-0.035em]"
                    >
                        {doctor.name}
                    </h2>
                    <p className="mt-3 text-lg text-petal">{doctor.designation}</p>

                    <p className="mt-8 max-w-xl font-display text-[clamp(1.35rem,2vw,1.8rem)] leading-[1.4]">
                        “Every visit begins with a conversation, not a catalogue.”
                    </p>

                    <dl className="mt-10 grid max-w-xl gap-x-10 border-b border-cream/20 sm:grid-cols-2">
                        {[
                            ["Qualifications", doctor.qualifications.replace(" · ", ", ")],
                            ["Specialities", doctor.additionalDesignations],
                            ["Experience", `${doctor.experienceYears}+ years in the medical field`],
                            ["Registration", doctor.registrationNumber],
                        ].map(([term, detail]) => (
                            <div key={term} className="border-t border-cream/20 py-4">
                                <dt className="text-sm text-cream/75">{term}</dt>
                                <dd className="mt-1 text-base font-semibold">{detail}</dd>
                            </div>
                        ))}
                    </dl>

                    <Link
                        href="/about"
                        className="mt-10 inline-flex min-h-14 items-center justify-center self-start rounded-full bg-cream px-7 text-[15px] font-semibold text-plum transition-colors duration-300 hover:bg-petal"
                    >
                        More about {doctor.name}
                    </Link>
                </div>
            </div>
        </section>
    );
}
