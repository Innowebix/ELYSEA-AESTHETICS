"use client";

import { Fragment as NavigationFragment } from "react";
import { DesktopTreatmentMenu, MobileTreatmentCollections } from "@/components/treatment-navigation-menu";
import { useEffect, useState } from "react";
import Link from "next/link";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight, Menu, Phone, CalendarDays, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/primitives";
import BookLink from "@/components/book-link";
import { useSmoothScroll } from "@/components/smooth-scroll";
import { CLINIC } from "@/lib/clinic";
import { STORY_LINKS } from "@/lib/story";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const { scrollTo, stop, start } = useSmoothScroll();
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
            <div aria-hidden="true" className="scroll-progress" />
            <DialogPrimitive.Root
                open={menuOpen}
                onOpenChange={setMenuOpen}
                modal
            >
                                                <header className="fixed inset-x-0 top-0 z-50">
                <div className={cn("px-3 pt-3 sm:px-6", menuOpen && "invisible")}>
                    <div
                        className={cn(
                            "mx-auto flex h-16 w-full max-w-7xl items-center justify-between rounded-full bg-cream px-4 transition-shadow duration-300 sm:px-5",
                            scrolled
                                ? "shadow-[0_10px_34px_-14px_rgba(58,36,48,0.38)]"
                                : "shadow-none"
                        )}
                    >
                        <Logo
                            tone="dark"
                            className="[&_.font-display]:!text-[15px] [&_span.relative]:!h-10 [&_span.relative]:!w-10"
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
                                            isActive ? "text-plum" : "text-plum/80 hover:text-wine"
                                        )}
                                    >
                                        {link.label}
                                        {isActive && (
                                            <span
                                                aria-hidden="true"
                                                className="absolute inset-x-2 bottom-0 h-px rounded-full bg-berry"
                                            />
                                        )}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="flex items-center gap-2.5">
                            <a
                                href={CLINIC.phoneHref}
                                className="grid h-11 w-11 place-items-center rounded-full border border-plum/25 text-plum transition-colors hover:border-plum hover:bg-plum hover:text-cream max-md:hidden"
                                aria-label={`Call us at ${CLINIC.phone}`}
                            >
                                <Phone className="h-4 w-4" />
                            </a>
                            <div className="hidden md:block">
                                <Button size="sm" asChild className="text-[13px] shadow-none hover:bg-wine hover:shadow-none">
                                    <BookLink>
                                        <CalendarDays className="h-3.5 w-3.5" />
                                        Request an appointment
                                    </BookLink>
                                </Button>
                            </div>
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

                        <nav
                            className="relative flex flex-1 flex-col px-6 pb-10 pt-28 sm:px-8"
                            aria-label="Mobile"
                        >
                            {STORY_LINKS.map((link) => (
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
                                <p className="text-sm text-cream/75">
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
                                    variant="inverse"
                                    size="lg"
                                    className="mt-6 w-full"
                                    asChild
                                >
                                    <BookLink onClick={() => setMenuOpen(false)}>
                                        <CalendarDays
                                            aria-hidden="true"
                                            className="h-4 w-4"
                                        />
                                        Request an appointment
                                    </BookLink>
                                </Button>
                            </div>
                        </nav>
                    </DialogPrimitive.Content>
                </DialogPrimitive.Overlay>
            </DialogPrimitive.Portal>
            </DialogPrimitive.Root>

            <button
                type="button"
                inert={!showTop || menuOpen}
                onClick={() => scrollTo("#main-content")}
                aria-label="Back to top"
                className={cn(
                    "fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-6 z-40 grid h-12 w-12 place-items-center rounded-full border border-gild/40 bg-plum text-cream shadow-lift transition-[background-color,opacity,transform,visibility] duration-300 hover:bg-wine motion-reduce:transition-none md:bottom-6",
                    (!showTop || menuOpen) && "invisible translate-y-4 opacity-0"
                )}
            >
                <ArrowUp className="h-5 w-5" />
            </button>
        </>
    );
}
