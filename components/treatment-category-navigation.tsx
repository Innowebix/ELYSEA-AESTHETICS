import Link from "next/link";
import { TREATMENT_CATEGORIES } from "@/lib/treatments";

interface Props {
    activeCategory?: string;
}

export default function TreatmentCategoryNavigation({
    activeCategory,
}: Props) {
    return (
        <nav
            aria-label="Treatment categories"
            className="rounded-[28px] border border-plum/10 bg-cream p-5 sm:p-8"
        >
            <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-plum/75">
                Explore by category
            </p>

            <div className="flex flex-wrap gap-2">
                <Link
                    href="/treatments"
                    aria-current={!activeCategory ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
                        !activeCategory
                            ? "border-plum bg-plum text-cream"
                            : "border-plum/10 text-plum hover:border-copper"
                    }`}
                >
                    All treatments
                </Link>

                {TREATMENT_CATEGORIES.map((category) => (
                    <Link
                        key={category.slug}
                        href={category.href}
                        aria-current={
                            activeCategory === category.slug
                                ? "page"
                                : undefined
                        }
                        className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
                            activeCategory === category.slug
                                ? "border-plum bg-plum text-cream"
                                : "border-plum/10 text-plum hover:border-copper"
                        }`}
                    >
                        {category.name}
                        <span className="text-xs opacity-80">
                            {category.serviceCount}
                        </span>
                    </Link>
                ))}
            </div>
        </nav>
    );
}
