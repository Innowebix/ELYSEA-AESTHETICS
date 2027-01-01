import type { ReactNode } from "react";
import type { Metadata } from "next";

import JsonLd from "@/components/json-ld";
import PhotoHero from "@/components/photo-hero";
import { CLINIC } from "@/lib/clinic";
import { POLICIES_APPROVED_ON } from "@/lib/policies";
import { getBreadcrumbSchema } from "@/lib/schema";
import { createPageMetadata } from "@/lib/seo";

import journal from "../app/insights/journal.module.css";
import styles from "./policy-page.module.css";

export interface PolicySection {
    id: string;
    heading: string;
    body: ReactNode;
}

/** A gap that only the clinic can fill. */
export function Fill({ children }: { children: ReactNode }) {
    return <mark className={styles.fill}>[Clinic: {children}]</mark>;
}

export function P({ children }: { children: ReactNode }) {
    return <p className={journal.articleParagraph}>{children}</p>;
}

export function Subheading({ children }: { children: ReactNode }) {
    return <h3 className={styles.subheading}>{children}</h3>;
}

export function List({ children }: { children: ReactNode }) {
    return <ul className={styles.list}>{children}</ul>;
}

export function Outside({ href, children }: { href: string; children: ReactNode }) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
        </a>
    );
}

/** Named entries, each with a few labelled facts. */
export function Records({
    items,
}: {
    items: readonly { name: string; facts: readonly (readonly [string, ReactNode])[] }[];
}) {
    return (
        <div className={styles.records}>
            {items.map(({ name, facts }) => (
                <div key={name} className={styles.record}>
                    <h3>{name}</h3>
                    <dl>
                        {facts.map(([label, value]) => (
                            <div key={label} className="contents">
                                <dt>{label}</dt>
                                <dd>{value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            ))}
        </div>
    );
}

export const clinicEmail = <a href={CLINIC.emailHref}>{CLINIC.email}</a>;
export const clinicPhone = <a href={CLINIC.phoneHref}>{CLINIC.phone}</a>;

export function createPolicyMetadata(
    title: string,
    description: string,
    pathname: string
): Metadata {
    return createPageMetadata({
        title: `${title} | ${CLINIC.name}`,
        description,
        pathname,
        indexable: POLICIES_APPROVED_ON !== null,
    });
}

/** The shared layout of the privacy policy, the cookie policy and the terms. */
export default function PolicyPage({
    title,
    introduction,
    pathname,
    image,
    position,
    sections,
}: {
    title: string;
    introduction: string;
    pathname: string;
    image: string;
    position?: string;
    sections: readonly PolicySection[];
}) {
    return (
        <div className="bg-porcelain text-plum">
            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", pathname: "/" },
                    { name: title, pathname },
                ])}
            />

            <PhotoHero
                src={image}
                position={position}
                trail={[{ label: "Home", href: "/" }, { label: title }]}
                title={title}
            >
                <p>{introduction}</p>
                <p className="mt-4 text-sm text-cream/90">
                    {POLICIES_APPROVED_ON ? (
                        <>
                            Last updated{" "}
                            <time dateTime={POLICIES_APPROVED_ON}>
                                {new Date(POLICIES_APPROVED_ON).toLocaleDateString(
                                    "en-IN",
                                    { dateStyle: "long", timeZone: "UTC" }
                                )}
                            </time>
                        </>
                    ) : (
                        "Draft under review by the clinic. The wording may still change."
                    )}
                </p>
            </PhotoHero>

            <div className={`${journal.container} ${journal.readingLayout}`}>
                <aside className={journal.readingSidebar}>
                    <nav aria-label="On this page">
                        <p className={journal.eyebrow}>On this page</p>
                        <ol className="mt-4">
                            {sections.map(({ id, heading }) => (
                                <li key={id}>
                                    <a href={`#${id}`} className={journal.chapterLink}>
                                        {heading}
                                    </a>
                                </li>
                            ))}
                        </ol>
                    </nav>
                </aside>

                <div className={`${journal.articleBody} ${styles.prose}`}>
                    {sections.map(({ id, heading, body }) => (
                        <section key={id} id={id} className={journal.articleChapter}>
                            <h2>{heading}</h2>
                            {body}
                        </section>
                    ))}
                </div>
            </div>
        </div>
    );
}
