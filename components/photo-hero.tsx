import type { ReactNode } from "react";
import Link from "next/link";

import { Flutes } from "@/components/flutes";
import HeroDepth from "@/components/hero-depth";
import { cn } from "@/lib/utils";

import styles from "./photo-hero.module.css";

export const heroButton =
    "inline-flex min-h-14 items-center justify-center gap-3 whitespace-nowrap rounded-full bg-cream px-7 text-[15px] font-semibold text-plum transition-colors duration-300 hover:bg-petal";

export const heroLink =
    "inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold text-cream underline decoration-cream/45 underline-offset-[6px] transition-colors hover:decoration-cream";

/**
 * The opening of every page: a photograph from edge to edge, with the words
 * set along its foot. While the page scrolls, the photograph moves more
 * slowly than the words. Each call should pass a position that keeps the
 * subject in view when a phone crops the sides.
 */
export default function PhotoHero({
    id,
    src,
    alt = "",
    position,
    layout = "cover",
    full = false,
    trail,
    title,
    footer,
    children,
}: {
    id?: string;
    src: string;
    alt?: string;
    position?: string;
    /** "portrait" stands an upright studio photograph at the right. */
    layout?: "cover" | "portrait";
    /** Fills the whole screen. */
    full?: boolean;
    /** Breadcrumb. The last entry is the current page. */
    trail?: readonly { label: string; href?: string }[];
    title: string;
    footer?: ReactNode;
    /** Introduction and actions. */
    children: ReactNode;
}) {
    return (
        <header
            id={id}
            className={cn(
                styles.hero,
                full && styles.full,
                layout === "portrait" && styles.studio
            )}
        >
            <HeroDepth className={styles.photo}>
                <Flutes
                    src={src}
                    alt={alt}
                    position={position}
                    sizes={
                        layout === "portrait"
                            ? "(min-width: 1024px) 50vw, 100vw"
                            : "(min-width: 1024px) 100vw, 130vw"
                    }
                    ribs={12}
                />
            </HeroDepth>

            <div className={styles.words}>
                <div className={styles.inner}>
                    {trail && (
                        <nav aria-label="Breadcrumb" className={styles.trail}>
                            {trail.map(({ label, href }, index) => (
                                <span key={label} className="inline-flex items-center gap-3">
                                    {index > 0 && <span aria-hidden="true">/</span>}
                                    {href ? (
                                        <Link href={href}>{label}</Link>
                                    ) : (
                                        <span aria-current="page">{label}</span>
                                    )}
                                </span>
                            ))}
                        </nav>
                    )}

                    <div className={styles.columns}>
                        <h1 className={cn(styles.title, title.length > 44 && styles.longTitle)}>
                            {title}
                        </h1>
                        <div className={styles.introduction}>{children}</div>
                    </div>

                    {footer && <div className={styles.footer}>{footer}</div>}
                </div>
            </div>
        </header>
    );
}
