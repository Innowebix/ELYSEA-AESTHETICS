"use client";

import { Fragment as NavigationFragment } from "react";
import { DesktopTreatmentMenu, MobileTreatmentCollections } from "@/components/treatment-navigation-menu";
import { useEffect, useState } from "react";
import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { ArrowUp, ArrowUpRight, Menu, Phone, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/primitives";
import { EASE_OUT, Magnetic } from "@/components/motion";
import { useSmoothScroll } from "@/components/smooth-scroll";
import { CLINIC, createWhatsAppUrl } from "@/lib/clinic";
import { STORY_LINKS } from "@/lib/story";
import { cn } from "@/lib/utils";

function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const reducedMotion = useReducedMotion();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 120,
        damping: 28,
        mass: 0.4,
    });
    return (
        <motion.div
            style={{ scaleX: reducedMotion ? scrollYProgress : scaleX }}
            className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-copper/60"
            aria-hidden="true"
        />
    );
}

export default function Navbar() {
    const { scrollTo, stop, start } = useSmoothScroll();
    const reducedMotion = useReducedMotion();
    const [scrolled, setScrolled] = useState(false);
    const [showTop, setShowTop] = useState(false);
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = useState(false);
    const [previousPathname, setPreviousPathname] = useState(pathname);

    if (previousPathname !== pathname) {
        setPreviousPathname(pathname);
        setMenuOpen(false);
    }

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 32);
            setShowTop(window.scrollY > 900);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        const media = window.matchMedia("(min-width: 1280px)");
        const closeOnDesktop = () => {
            if (media.matches) setMenuOpen(false);
        };
        media.addEventListener("change", closeOnDesktop);
        return () => media.removeEventListener("change", closeOnDesktop);
    }, []);

    // Radix manages modal focus and browser scroll locking.
    // Lenis is paused independently while the menu is open.
    useEffect(() => {
        if (!menuOpen) return;

        stop();

        return () => {
            start();
        };
    }, [menuOpen, stop, start]);

    return (
        <>
            <ScrollProgress />
            <DialogPrimitive.Root
                open={menuOpen}
                onOpenChange={setMenuOpen}
                modal
            >
                                                <header className="fixed inset-x-0 top-0 z-50">
                <div
                    className={cn(
                        "transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        menuOpen
                            ? "px-0 pt-0"
                            : scrolled || pathname !== "/"
                                ? "px-4 pt-3 sm:px-6"
                                : "px-4 pt-0 sm:px-6"
                    )}
                >
                    <div
                        className={cn(
                            "mx-auto flex w-full max-w-7xl items-center justify-between transition-[height,border-radius,background-color,box-shadow,border-color,padding,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
                            menuOpen
                                ? "h-20 rounded-none border border-transparent bg-transparent px-6 shadow-none backdrop-blur-0"
                                : scrolled || pathname !== "/"
                                    ? "h-[3.75rem] rounded-full border border-white/50 bg-cream/55 px-4 shadow-[0_12px_40px_-18px_rgba(58,36,48,0.22)] backdrop-blur-2xl sm:px-5 supports-[backdrop-filter]:bg-cream/40"
                                    : "h-20 rounded-none border border-transparent bg-cream/15 px-2 shadow-none backdrop-blur-md sm:px-4 supports-[backdrop-filter]:bg-cream/10"
                        )}
                    >
                        <Logo
                            tone="dark"
                            className={cn(
                                "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                                (scrolled || pathname !== "/") && !menuOpen &&
                                    "[&_span.relative]:!h-9 [&_span.relative]:!w-9 [&_.font-display]:!text-[13px] [&_.font-display]:!leading-tight"
                            )}
                        />

                        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
                            {STORY_LINKS.map((link) => {
            if (link.href === "/treatments") {
                return (
                    <DesktopTreatmentMenu
                        key={`treatments-menu:${pathname}`}
                        pathname={pathname}
                    />
                );
            }
                                const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href + "/"));
                                return (
                                    <Link
                                        key={link.href}
                                        aria-current={pathname === link.href ? "page" : undefined}
                                        href={link.href}
                                        className={cn(
                                            "relative whitespace-nowrap px-2.5 py-1.5 text-[13px] font-semibold tracking-wide transition-colors duration-300",
                                            isActive ? "text-plum" : "text-plum/80 hover:text-copper-text"
                                        )}
                                    >
                                        {link.label}
                                        {isActive && (
                                            <motion.span
                                                layoutId="nav-underline"
                                                className="absolute inset-x-2 bottom-0 h-px rounded-full bg-copper"
                                                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className={cn("flex items-center", scrolled && !menuOpen ? "gap-1.5" : "gap-2.5")}>
                            <a
                                href={CLINIC.phoneHref}
                                className={cn(
                                    "hidden place-items-center rounded-full border transition-colors 2xl:grid",
                                    scrolled && !menuOpen ? "h-9 w-9" : "h-11 w-11",
                                    menuOpen
                                        ? "border-cream/25 text-cream hover:border-gild hover:text-gild"
                                        : "border-plum/20 text-plum hover:border-copper hover:text-copper-text"
                                )}
                                aria-label={`Call us at ${CLINIC.phone}`}
                            >
                                <Phone className="h-4 w-4" />
                            </a>
                            <Magnetic strength={0.22} className="hidden md:inline-block">
                                <Button variant="accent" size="sm" asChild className={cn("border-0 bg-none bg-plum text-cream shadow-none hover:bg-ink", menuOpen && "invisible")}>
                                    <a
                                        href={createWhatsAppUrl()}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <MessageCircle className="h-3.5 w-3.5" />
                                        WhatsApp enquiry
                                    </a>
                                </Button>
                            </Magnetic>
                            <DialogPrimitive.Trigger asChild>
                                <button
                                    type="button"
                                    aria-label="Open navigation menu"
                                    className="js-only-menu-trigger grid h-11 w-11 place-items-center rounded-full border border-plum/20 text-plum transition-colors xl:hidden"
                                >
                                    <Menu
                                        aria-hidden="true"
                                        className="h-5 w-5"
                                    />
                                </button>
                            </DialogPrimitive.Trigger>
                        </div>
                    </div>
                </div>
            </header>

            <DialogPrimitive.Portal>
                <DialogPrimitive.Overlay
                    className="fixed inset-0 z-[110] overflow-y-auto overscroll-contain bg-plum"
                    data-lenis-prevent
                >
                    <DialogPrimitive.Content
                        aria-modal="true"
                        aria-describedby={undefined}
                        className="relative flex min-h-full flex-col overflow-x-clip bg-plum"
                        onCloseAutoFocus={(event) => {
                            if (
                                window.matchMedia(
                                    "(min-width: 1280px)"
                                ).matches
                            ) {
                                event.preventDefault();

                                const target =
                                    document.querySelector<HTMLElement>(
                                        'nav[aria-label="Primary"] a[aria-current="page"]'
                                    ) ??
                                    document.querySelector<HTMLElement>(
                                        'nav[aria-label="Primary"] a'
                                    ) ??
                                    document.getElementById("main-content");

                                target?.focus({ preventScroll: true });
                            }
                        }}
                    >
                        <DialogPrimitive.Title className="sr-only">
                            Mobile navigation
                        </DialogPrimitive.Title>

                        <DialogPrimitive.Close asChild>
                            <button
                                type="button"
                                aria-label="Close navigation menu"
                                className="absolute right-6 top-6 z-10 grid h-11 w-11 place-items-center rounded-full border border-cream/30 text-cream"
                            >
                                <X
                                    aria-hidden="true"
                                    className="h-5 w-5"
                                />
                            </button>
                        </DialogPrimitive.Close>

                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 animate-aurora-a rounded-full bg-rose/25 blur-3xl"
                        />

                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 animate-aurora-b rounded-full bg-gild/15 blur-3xl"
                        />

                        <nav
                            className="relative flex flex-1 flex-col px-6 pb-10 pt-28 sm:px-8"
                            aria-label="Mobile"
                        >
                            {STORY_LINKS.map((link, i) => (
            <NavigationFragment key={link.href}>
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    aria-current={
                                        pathname === link.href
                                            ? "page"
                                            : undefined
                                    }
                                    onClick={(event) => {
                                        if (
                                            !event.defaultPrevented &&
                                            event.button === 0 &&
                                            !event.metaKey &&
                                            !event.ctrlKey &&
                                            !event.shiftKey &&
                                            !event.altKey
                                        ) {
                                            setMenuOpen(false);
                                        }
                                    }}
                                    className="group flex items-baseline gap-4 border-b border-cream/10 py-4"
                                >
                                    <span
                                        aria-hidden="true"
                                        className="font-display text-sm italic text-gild"
                                    >
                                        0{i + 1}
                                    </span>

                                    <span className="min-w-0 font-display text-3xl font-medium text-cream transition-colors group-hover:text-petal sm:text-4xl">
                                        {link.label}
                                    </span>

                                    <ArrowUpRight
                                        aria-hidden="true"
                                        className="ml-auto h-5 w-5 shrink-0 text-cream/65 transition-colors group-hover:text-gild"
                                    />
                                </Link>

            {link.href === "/treatments" && (
                <MobileTreatmentCollections
                    pathname={pathname}
                    onNavigate={() => setMenuOpen(false)}
                />
            )}

            </NavigationFragment>
        ))}
        <div className="mt-auto pt-10">
                                <p className="font-display text-xl italic text-petal">
                                    You are not a before photo.
                                </p>

                                <p className="mt-4 text-sm text-cream/75">
                                    {CLINIC.address1}
                                </p>

                                <p className="text-sm text-cream/75">
                                    {CLINIC.address2}
                                </p>

                                <a
                                    href={CLINIC.phoneHref}
                                    className="mt-2 inline-flex min-h-11 items-center font-display text-xl text-gild"
                                >
                                    {CLINIC.phone}
                                </a>

                                <Button
                                    variant="accent"
                                    size="lg"
                                    className="mt-6 w-full"
                                    asChild
                                >
                                    <a
                                        href={createWhatsAppUrl()}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <MessageCircle
                                            aria-hidden="true"
                                            className="h-4 w-4"
                                        />
                                        Enquire on WhatsApp
                                    </a>
                                </Button>
                            </div>
                        </nav>
                    </DialogPrimitive.Content>
                </DialogPrimitive.Overlay>
            </DialogPrimitive.Portal>
            </DialogPrimitive.Root>

            <AnimatePresence>
                {showTop && !menuOpen && (
                    <motion.button
                        type="button"
                        initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.9 }}
                        transition={{ ease: EASE_OUT, duration: reducedMotion ? 0 : 0.4 }}
                        onClick={() => scrollTo("#main-content")}
                        aria-label="Back to top"
                        className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-gild/40 bg-plum text-cream shadow-lift transition-colors hover:bg-copper-text md:bottom-6"
                    >
                        <ArrowUp className="h-5 w-5" />
                    </motion.button>
                )}
            </AnimatePresence>
        </>
    );
}
