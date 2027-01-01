"use client";

import { useId, useState } from "react";
import { Mail, MessageCircle, Phone } from "lucide-react";

import OpenStatus from "@/components/open-status";
import { CLINIC, HOURS, createWhatsAppUrl } from "@/lib/clinic";
import { TREATMENT_CATEGORIES } from "@/lib/treatments";

const UNSURE = "I'm not sure yet";
const ANY_TIME = "Any time";
const ANY_DAY = "Any day";

const OPEN_DAYS = HOURS.filter((row) => !row.closed);
const DAYS = [ANY_DAY, ...OPEN_DAYS.map((row) => row.label)];

/** A part of the day is offered only if the clinic is open when it starts. */
const PARTS_OF_DAY = [
    { label: "Morning", starts: "10:00" },
    { label: "Afternoon", starts: "12:00" },
    { label: "Evening", starts: "17:00" },
];

function getTimes(day: string) {
    const closes = OPEN_DAYS.find((row) => row.label === day)?.closes;

    return [
        ANY_TIME,
        ...PARTS_OF_DAY
            .filter((part) => !closes || part.starts < closes)
            .map((part) => part.label),
    ];
}

function describeTime(day: string, time: string) {
    if (day === ANY_DAY && time === ANY_TIME) return "Any day and time works for me.";
    if (day === ANY_DAY) return `I'd prefer the ${time.toLowerCase()}, on any day.`;
    if (time === ANY_TIME) return `I'd prefer ${day}, at any time.`;
    return `I'd prefer ${day} ${time.toLowerCase()}.`;
}

function Choices({
    legend,
    options,
    value,
    onChange,
}: {
    legend: string;
    options: readonly string[];
    value: string;
    onChange: (value: string) => void;
}) {
    const name = useId();

    return (
        <fieldset>
            <legend className="text-[15px] font-semibold">{legend}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
                {options.map((option) => (
                    <label key={option} className="relative">
                        <input
                            type="radio"
                            name={name}
                            value={option}
                            checked={value === option}
                            onChange={() => onChange(option)}
                            className="peer absolute inset-0 h-full w-full cursor-pointer appearance-none rounded-full"
                        />
                        <span className="pointer-events-none relative flex min-h-11 items-center rounded-full border border-plum/35 px-4 text-sm font-medium transition-colors duration-200 peer-checked:border-plum peer-checked:bg-plum peer-checked:text-cream peer-hover:border-plum">
                            {option}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

/**
 * Builds a WhatsApp appointment request and shows the exact message first.
 * It opens an enquiry; it does not confirm an appointment.
 */
export default function EnquiryBand({
    id = "enquire",
    topic,
}: {
    id?: string;
    /** Preselected category or treatment name. */
    topic?: string;
}) {
    const categories = TREATMENT_CATEGORIES.map((category) => category.name);
    const options = [
        ...(topic && !categories.includes(topic) ? [topic] : []),
        ...categories,
        UNSURE,
    ];

    const [choice, setChoice] = useState(topic ?? UNSURE);
    const [day, setDay] = useState(ANY_DAY);
    const [chosenTime, setTime] = useState(ANY_TIME);

    const times = getTimes(day);
    const time = times.includes(chosenTime) ? chosenTime : ANY_TIME;
    const hours = OPEN_DAYS.find((row) => row.label === day)?.time;

    const message = [
        `Hello ${CLINIC.name}, I would like to request an appointment.`,
        choice === UNSURE
            ? "I'm not sure which treatment I need yet."
            : `I'd like to ask about: ${choice}.`,
        describeTime(day, time),
    ].join(" ");

    return (
        <section
            id={id}
            data-enquiry=""
            tabIndex={-1}
            aria-labelledby={`${id}-title`}
            className="ribbed scroll-mt-20 focus:outline-none bg-blush py-16 text-plum sm:py-24"
        >
            <div className="mx-auto grid w-full max-w-[1440px] gap-12 px-5 sm:px-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
                <div className="lg:col-span-7">
                    <h2
                        id={`${id}-title`}
                        className="font-display text-[clamp(2.2rem,4vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.03em]"
                    >
                        Request an appointment
                    </h2>
                    <p className="mt-4 max-w-lg text-base leading-relaxed text-plum/85">
                        Answer three quick questions and we&apos;ll write the WhatsApp
                        message for you. The clinic replies to confirm a date and time.
                    </p>

                    <div className="mt-9 space-y-8">
                        <Choices
                            legend="What would you like help with?"
                            options={options}
                            value={choice}
                            onChange={setChoice}
                        />
                        <Choices
                            legend="Which day suits you?"
                            options={DAYS}
                            value={day}
                            onChange={setDay}
                        />
                        <div>
                            <Choices
                                legend="What time of day?"
                                options={times}
                                value={time}
                                onChange={setTime}
                            />
                            <p
                                aria-live="polite"
                                className="mt-3 min-h-5 text-sm text-plum/85"
                            >
                                {hours && `Open ${hours} on ${day}.`}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="self-end lg:col-span-5">
                    <p className="text-[15px] font-semibold">Your message</p>
                    <p
                        aria-live="polite"
                        className="mt-3 min-h-[9.5rem] rounded-[24px] rounded-br-[4px] bg-cream p-6 text-base leading-relaxed"
                    >
                        {message}
                    </p>

                    <a
                        href={createWhatsAppUrl(message)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 flex min-h-14 items-center justify-center gap-3 rounded-full bg-plum px-7 text-[15px] font-semibold text-cream transition-colors hover:bg-wine"
                    >
                        <MessageCircle aria-hidden="true" className="h-5 w-5" />
                        Open in WhatsApp
                    </a>

                    <div className="mt-6 flex flex-wrap gap-x-7 gap-y-1 text-sm font-semibold">
                        <a
                            href={CLINIC.phoneHref}
                            className="inline-flex min-h-11 items-center gap-2.5 hover:text-wine"
                        >
                            <Phone aria-hidden="true" className="h-4 w-4" />
                            {CLINIC.phone}
                        </a>
                        <a
                            href={CLINIC.emailHref}
                            className="inline-flex min-h-11 items-center gap-2.5 hover:text-wine"
                        >
                            <Mail aria-hidden="true" className="h-4 w-4" />
                            {CLINIC.email}
                        </a>
                    </div>
                    <OpenStatus className="mt-1 text-sm text-plum/85" />
                </div>
            </div>
        </section>
    );
}
