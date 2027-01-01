"use client";

import { CLINIC_MEDIA } from "@/lib/clinic-media";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
    tone = "dark",
    className,
}: {
    tone?: "dark" | "light";
    className?: string;
}) {
    return (
        <Link
            href="/"
            className={cn("group inline-flex items-center gap-2.5 text-left", className)}
            aria-label="Elysèa Aesthetics — go to homepage"
        >
            <span className={cn("relative grid h-12 w-12 shrink-0 place-items-center transition-all duration-500 group-hover:-translate-y-0.5",tone==="light"?"overflow-hidden rounded-[14px] border border-white/70 bg-[#FFF9F0] p-1 shadow-[0_5px_18px_rgba(0,0,0,0.32)]":"rounded-full")}>
                <Image
                    src={CLINIC_MEDIA.brandEmblem}
                    alt=""
                    width={48}
                    height={48}
                    sizes="44px"
                    draggable={false}
                    className="relative h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                />
            </span>
            <span className="flex flex-col">
                <span
                    className={cn(
                        "font-display text-lg font-semibold leading-none tracking-[0.22em]",
                        tone === "dark" ? "text-plum" : "text-[#FFF9F0]"
                    )}
                >
                    ELYSÈA
                </span>
                <span
                    className={cn(
                        "mt-1 text-[8.5px] font-bold leading-none tracking-[0.5em] transition-all duration-500 group-hover:tracking-[0.62em]",
                        tone === "dark" ? "text-wine" : "text-gild"
                    )}
                >
                    AESTHETICS
                </span>
            </span>
        </Link>
    );
}

