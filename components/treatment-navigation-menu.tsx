"use client";

import {
    useCallback,
    useEffect,
    useRef,
    useState,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
    ArrowUpRight,
    ChevronDown,
} from "lucide-react";

import {
    TREATMENT_CATEGORIES,
    TREATMENT_STATS,
} from "@/lib/treatments";

import { TREATMENT_MEDIA } from "@/lib/treatment-media";

import styles from "./treatment-navigation-menu.module.css";

interface DesktopProps {
    pathname: string;
}

export function DesktopTreatmentMenu({
    pathname,
}: DesktopProps) {
    const [isOpen, setIsOpen] = useState(false);

    const root = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const panel = useRef<HTMLDivElement>(null);
    const closeTimer = useRef<number | null>(null);

    const active =
        pathname === "/treatments" ||
        pathname.startsWith("/treatments/");

    const cancelClose = useCallback(() => {
        if (closeTimer.current !== null) {
            window.clearTimeout(closeTimer.current);
            closeTimer.current = null;
        }
    }, []);

    const openMenu = useCallback(() => {
        cancelClose();
        setIsOpen(true);
    }, [cancelClose]);

    const closeMenu = useCallback(
        (restoreFocus = false) => {
            cancelClose();

            if (restoreFocus) {
                trigger.current?.focus({
                    preventScroll: true,
                });
            }

            setIsOpen(false);
        },
        [cancelClose]
    );

    function scheduleClose() {
        cancelClose();

        closeTimer.current = window.setTimeout(() => {
            closeTimer.current = null;

            // Preserve keyboard navigation.
            if (
                panel.current?.contains(
                    document.activeElement
                )
            ) {
                return;
            }

            setIsOpen(false);
        }, 180);
    }

    useEffect(() => {
        function handleOutside(event: PointerEvent) {
            if (
                event.target instanceof Node &&
                !root.current?.contains(event.target)
            ) {
                closeMenu();
            }
        }

        function handleEscape(event: KeyboardEvent) {
            if (
                event.key === "Escape" &&
                isOpen
            ) {
                event.preventDefault();
                closeMenu(true);
            }
        }

        const media = window.matchMedia(
            "(min-width: 1280px)"
        );

        function handleResize() {
            if (!media.matches) {
                closeMenu();
            }
        }

        document.addEventListener(
            "pointerdown",
            handleOutside
        );

        document.addEventListener(
            "keydown",
            handleEscape
        );

        media.addEventListener(
            "change",
            handleResize
        );

        return () => {
            document.removeEventListener(
                "pointerdown",
                handleOutside
            );

            document.removeEventListener(
                "keydown",
                handleEscape
            );

            media.removeEventListener(
                "change",
                handleResize
            );
        };
    }, [isOpen, closeMenu]);

    useEffect(() => {
        return cancelClose;
    }, [cancelClose]);

    return (
        <div
            ref={root}
            className={styles.root}
            onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                    openMenu();
                }
            }}
            onPointerLeave={(event) => {
                if (event.pointerType === "mouse") {
                    scheduleClose();
                }
            }}
            onBlur={(event) => {
                if (
                    event.relatedTarget instanceof Node &&
                    !event.currentTarget.contains(
                        event.relatedTarget
                    )
                ) {
                    closeMenu();
                }
            }}
        >

            {/* Navigation trigger */}

            <Link
                href="/treatments"
                aria-current={
                    pathname === "/treatments"
                        ? "page"
                        : undefined
                }
                onClick={() => closeMenu()}
                className={`${styles.navLink} ${
                    active || isOpen
                        ? styles.activeLink
                        : ""
                }`}
            >
                Treatments

                {active && (
                    <span
                        aria-hidden="true"
                        className={styles.activeIndicator}
                    />
                )}
            </Link>

            {/* Keyboard and touchscreen fallback */}

            <button
                ref={trigger}
                type="button"
                aria-label="Explore treatment categories"
                aria-expanded={isOpen}
                aria-controls="desktop-treatment-menu"
                onClick={() => {
                    if (isOpen) {
                        closeMenu();
                    } else {
                        openMenu();
                    }
                }}
                className={styles.trigger}
            >
                <ChevronDown
                    aria-hidden="true"
                    className={`${styles.chevron} ${
                        isOpen ? styles.chevronOpen : ""
                    }`}
                />
            </button>

            {/* Persistent panel enables entrance AND exit animations */}

            <div
                ref={panel}
                id="desktop-treatment-menu"
                data-open={isOpen}
                aria-hidden={!isOpen}
                inert={!isOpen}
                data-lenis-prevent
                onPointerEnter={cancelClose}
                className={styles.panel}
            >

                {/* Compact editorial masthead */}

                <div className={styles.panelHeader}>

                    <div className={styles.headerIdentity}>

                        <span className={styles.headerLine} />

                        <p className={styles.eyebrow}>
                            The Elysèa collection
                        </p>

                    </div>

                    <span className={styles.collectionCount}>

                        {TREATMENT_STATS.categoryCount}
                        {" collections · "}
                        {TREATMENT_STATS.serviceCount}
                        {" treatments"}

                    </span>

                </div>

                {/* Three-column text-only treatment directory */}

                <ul className={styles.categoryGrid}>

                    {TREATMENT_CATEGORIES.map((category) => {

                        const isCurrent =
                            pathname === category.href ||
                            pathname.startsWith(
                                category.href + "/"
                            );

                        return (
                            <li
                                key={category.slug}
                                className={styles.categoryItem}
                            >

                                <Link
                                    href={category.href}
                                    prefetch={false}
                                    aria-current={
                                        pathname === category.href
                                            ? "page"
                                            : undefined
                                    }
                                    onClick={() => closeMenu()}
                                    className={`${styles.categoryLink} ${
                                        isCurrent
                                            ? styles.currentCategory
                                            : ""
                                    }`}
                                >

                                    <span className={styles.categoryNumber}>
                                        {category.number}
                                    </span>

                                    <div className={styles.categoryContent}>

                                        <p className={styles.categoryName}>
                                            {category.name}
                                        </p>

                                        <p className={styles.categoryCount}>
                                            {category.serviceCount}
                                            {" treatments"}
                                        </p>

                                    </div>

                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className={styles.categoryArrow}
                                    />

                                </Link>

                            </li>
                        );
                    })}

                </ul>

                {/* Minimal navigation actions */}

                <div className={styles.panelFooter}>

                    <Link
                        href="/treatments"
                        onClick={() => closeMenu()}
                        className={styles.primaryAction}
                    >

                        Explore all treatments

                        <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4"
                        />

                    </Link>

                    <Link
                        href="/contact"
                        onClick={() => closeMenu()}
                        className={styles.secondaryAction}
                    >

                        Speak with our clinic

                        <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4"
                        />

                    </Link>

                </div>

            </div>

        </div>
    );
}

interface MobileProps {
    pathname: string;
    onNavigate: () => void;
}

export function MobileTreatmentCollections({
    pathname,
    onNavigate,
}: MobileProps) {
    return (
        <details className="group/mobile-collections
            border-b border-cream/15 py-2">

            <summary className="flex min-h-12
                cursor-pointer list-none items-center
                justify-between gap-4 py-2 pl-9
                text-sm font-semibold text-gild
                [&::-webkit-details-marker]:hidden">

                Explore treatment collections

                <ChevronDown
                    aria-hidden="true"
                    className="h-5 w-5 shrink-0
                        motion-safe:transition-transform
                        group-open/mobile-collections:rotate-180"
                />

            </summary>

            <ul className="space-y-2 pb-5 pt-2">

                {TREATMENT_CATEGORIES.map((category) => {
                    const media =
                        TREATMENT_MEDIA[category.slug];

                    return (
                        <li key={category.slug}>

                            <Link
                                href={category.href}
                                prefetch={false}
                                aria-current={
                                    pathname === category.href
                                        ? "page"
                                        : undefined
                                }
                                onClick={(event) => {
                                    if (
                                        event.button === 0 &&
                                        !event.ctrlKey &&
                                        !event.metaKey &&
                                        !event.altKey &&
                                        !event.shiftKey
                                    ) {
                                        onNavigate();
                                    }
                                }}
                                className="flex min-h-[72px]
                                    items-center gap-4
                                    rounded-xl border
                                    border-cream/15
                                    bg-cream/5 p-2
                                    text-cream
                                    hover:bg-cream/10"
                            >

                                <div className="relative
                                    h-16 w-16 shrink-0
                                    overflow-hidden
                                    rounded-lg bg-sand">

                                    {media && (
                                        <Image
                                            src={media.src}
                                            alt=""
                                            fill
                                            sizes="64px"
                                            className="object-cover"
                                            style={{
                                                objectPosition:
                                                    media.position,
                                            }}
                                        />
                                    )}

                                </div>

                                <div className="min-w-0 flex-1">

                                    <p className="font-display
                                        text-lg leading-tight">

                                        {category.name}

                                    </p>

                                    <p className="mt-1 text-[10px]
                                        text-cream/80">

                                        {category.serviceCount}
                                        {" treatments"}

                                    </p>

                                </div>

                                <ArrowUpRight
                                    aria-hidden="true"
                                    className="mr-2 h-4 w-4
                                        shrink-0 text-gild"
                                />

                            </Link>

                        </li>
                    );
                })}

            </ul>

        </details>
    );
}
