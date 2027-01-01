"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Flutes } from "@/components/flutes";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { TREATMENT_MEDIA } from "@/lib/treatment-media";
import { TREATMENT_CATEGORIES, TREATMENT_STATS } from "@/lib/treatments";
import { cn } from "@/lib/utils";

/** Long enough to cross another row on the way to the photograph. */
const HOVER_INTENT = 110;

function getMedia(slug: string) {
    return (
        TREATMENT_MEDIA[slug] ?? {
            src: CLINIC_MEDIA.receptionWide,
            position: "center",
        }
    );
}

export default function TreatmentIndex() {
    const [{ active, previous }, setView] = useState<{
        active: number;
        previous: number | null;
    }>({ active: 0, previous: null });
    const timer = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timer.current), []);

    function show(index: number, delay = 0) {
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => {
            setView((view) =>
                view.active === index
                    ? view
                    : { active: index, previous: view.active }
            );
        }, delay);
    }

    const category = TREATMENT_CATEGORIES[active];
    const media = getMedia(category.slug);
    const before =
        previous === null
            ? null
            : getMedia(TREATMENT_CATEGORIES[previous].slug);

    return (
        <section
            aria-labelledby="treatments-title"
            className="bg-cream py-16 text-plum sm:py-24 lg:py-28"
        >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
                <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
                    <div>
                        <h2
                            id="treatments-title"
                            className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                        >
                            What would you like help with?
                        </h2>
                        <p className="mt-4 max-w-lg text-base leading-relaxed text-plum/80">
                            {TREATMENT_STATS.serviceCount} treatments in{" "}
                            {TREATMENT_STATS.categoryCount} areas. Choose one to see
                            what the clinic offers.
                        </p>
                    </div>
                    <Link
                        href="/treatments"
                        className="inline-flex min-h-11 items-center text-[15px] font-semibold underline decoration-plum/35 underline-offset-[6px] transition-colors hover:text-wine hover:decoration-wine"
                    >
                        Search all treatments
                    </Link>
                </div>

                <div className="mt-9 grid gap-x-16 lg:mt-14 lg:grid-cols-12 xl:gap-x-24">
                    <ul
                        className="border-b border-plum/15 lg:col-span-7"
                        onPointerLeave={() => window.clearTimeout(timer.current)}
                    >
                        {TREATMENT_CATEGORIES.map((item, index) => {
                            const thumbnail = getMedia(item.slug);
                            const isActive = index === active;

                            return (
                                <li key={item.slug} className="border-t border-plum/15">
                                    <Link
                                        href={item.href}
                                        onPointerEnter={(event) => {
                                            if (event.pointerType === "mouse") {
                                                show(index, HOVER_INTENT);
                                            }
                                        }}
                                        onFocus={() => show(index)}
                                        className="group flex items-center gap-4 py-4 lg:min-h-[104px] lg:gap-6 lg:py-3"
                                    >
                                        <span className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-2xl bg-sand lg:hidden">
                                            <Image
                                                src={thumbnail.src}
                                                alt=""
                                                fill
                                                sizes="120px"
                                                className="object-cover"
                                                style={{ objectPosition: thumbnail.position }}
                                            />
                                        </span>
                                        <span
                                            className={cn(
                                                "min-w-0 flex-1 transition-[transform,color] duration-500 ease-out",
                                                isActive && "lg:text-wine motion-safe:lg:translate-x-4"
                                            )}
                                        >
                                            <span className="block font-display text-[1.6rem] font-medium leading-tight tracking-[-0.03em] lg:text-[clamp(2.2rem,3.4vw,3.2rem)]">
                                                {item.name}
                                            </span>
                                            <span className="mt-1 block text-sm leading-relaxed text-plum/75 lg:hidden">
                                                {item.services
                                                    .slice(0, 2)
                                                    .map((service) => service.name)
                                                    .join(", ")}{" "}
                                                and {item.services.length - 2} more
                                            </span>
                                        </span>
                                        <ArrowRight
                                            aria-hidden="true"
                                            className={cn(
                                                "h-5 w-5 shrink-0 transition-opacity duration-300 lg:h-6 lg:w-6",
                                                isActive ? "lg:text-wine" : "lg:opacity-30"
                                            )}
                                        />
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Desktop preview of the highlighted area */}
                    <div className="hidden lg:col-span-5 lg:block">
                        <div className="relative aspect-[5/4] overflow-hidden rounded-[28px] bg-sand">
                            {before && (
                                <Image
                                    src={before.src}
                                    alt=""
                                    fill
                                    sizes="45vw"
                                    className="object-cover"
                                    style={{ objectPosition: before.position }}
                                />
                            )}
                            <Flutes
                                key={category.slug}
                                src={media.src}
                                position={media.position}
                                sizes="45vw"
                                ribs={7}
                                mode={before ? "swap" : "scroll"}
                            />
                        </div>

                        <p className="mt-6 text-[15px] font-semibold">
                            {category.name} treatments
                        </p>
                        <ul className="mt-2 flex min-h-[132px] flex-wrap content-start gap-x-5">
                            {category.services.map((service) => (
                                <li key={service.id}>
                                    <Link
                                        href={service.href}
                                        className="inline-flex min-h-8 items-center text-[15px] text-plum/85 underline decoration-plum/25 underline-offset-4 transition-colors hover:text-wine hover:decoration-wine"
                                    >
                                        {service.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
