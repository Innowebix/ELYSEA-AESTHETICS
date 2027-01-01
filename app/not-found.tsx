import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
    return (
        <section className="flex min-h-[70vh] items-center justify-center bg-porcelain px-5 pb-16 pt-28 text-center sm:px-8">
            <div className="mx-auto max-w-3xl">

                <h1 className="mt-6 font-display text-5xl leading-tight text-plum sm:text-7xl">
                    Page not found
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
