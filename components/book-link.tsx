"use client";

import type { ComponentProps } from "react";
import Link from "next/link";

import { useSmoothScroll } from "@/components/smooth-scroll";

/** Every appointment form on the website carries this attribute. */
const FORM = "[data-enquiry]";

/**
 * Takes people to the appointment form on the page they are reading, which
 * already knows the treatment. Pages without a form, and browsers without
 * JavaScript, go to the one on the Contact page.
 */
export default function BookLink({
    onClick,
    ...props
}: Omit<ComponentProps<typeof Link>, "href">) {
    const { scrollTo } = useSmoothScroll();

    return (
        <Link
            {...props}
            href="/contact#appointment"
            onClick={(event) => {
                onClick?.(event);

                if (
                    event.defaultPrevented ||
                    event.button !== 0 ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                ) return;

                const form = document.querySelector<HTMLElement>(FORM);
                if (!form) return;

                event.preventDefault();

                // Lets an open menu close and release the page first.
                window.setTimeout(() => {
                    form.focus({ preventScroll: true });
                    scrollTo(FORM);
                }, 60);
            }}
        />
    );
}
