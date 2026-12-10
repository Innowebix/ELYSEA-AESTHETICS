import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
    return (
        <section className="flex min-h-[75vh] items-center justify-center bg-porcelain px-5 pb-20 pt-36 text-center sm:px-8">
            <div className="mx-auto max-w-3xl">
                <p
                    aria-hidden="true"
                    className="font-display text-[100px] leading-none text-copper/30 sm:text-[180px]"
                >
                    404
                </p>

                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-plum/70">
                    Page not found
                </p>

                <h1 className="mt-6 font-display text-5xl leading-tight text-plum sm:text-7xl">
                    A little
                    <span className="block italic text-copper">
                        detour.
                    </span>
                </h1>

                <p className="mx-auto mt-6 max-w-lg leading-relaxed text-plum/75">
                    The page you are looking for may have moved
                    or may no longer be available. You can still
                    explore our clinic and treatment collection.
                </p>

                <div className="mt-9 flex flex-wrap justify-center gap-3">
                    <Link
                        href="/"
                        className="inline-flex min-h-12 items-center gap-3 rounded-full bg-plum px-7 py-3.5 text-sm font-semibold text-cream"
                    >
                        Back to home
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </Link>

                    <Link
                        href="/treatments"
                        className="inline-flex min-h-12 items-center gap-3 rounded-full border border-plum/20 px-7 py-3.5 text-sm font-semibold text-plum"
                    >
                        Explore treatments
                    </Link>
                </div>
            </div>
        </section>
    );
}
