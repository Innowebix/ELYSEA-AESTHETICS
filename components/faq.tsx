"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  Star,
} from "lucide-react";
import { CLINIC, HOURS_GROUPS, createWhatsAppUrl } from "@/lib/clinic";
import { FAQS } from "@/lib/clinic-content";

const WHATSAPP_URL = createWhatsAppUrl();
export default function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative isolate overflow-hidden bg-cream py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-blush/25 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">

        {/* Left: Introduction and contact */}
        <div

          className="lg:sticky lg:top-28 lg:self-start"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-copper" />

            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-copper-text">
              Here to help
            </span>
          </div>

          <h2
            id="faq-heading"
            className="font-display text-[clamp(2.8rem,5vw,4.5rem)] font-medium leading-[1.08] tracking-[-0.04em] text-plum"
          >
            Before you

            <span className="mt-2 block italic text-copper-text">
              visit.
            </span>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-[1.95] text-plum/80 sm:text-base">
            Have questions about our clinic or services?
            Find the essential information here, or get
            in touch with our team directly.
          </p>

          {/* Rating */}
          {CLINIC.reviewVerifiedOn && (
            <a
              href={CLINIC.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 flex items-center gap-4 border-y border-sand/80 py-5"
              aria-label={`Read Elysèa's ${CLINIC.rating} out of 5 Google rating and reviews`}
            >
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blush/60 text-copper-text">
                <Star className="h-5 w-5 fill-current" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl text-plum">
                    {CLINIC.rating.toFixed(1)}/5
                  </span>

                  <div className="flex gap-0.5 text-gild">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="h-3 w-3 fill-current" />
                    ))}
                  </div>
                </div>

                <p className="mt-1 text-xs text-plum/80">
                  Google rating · {CLINIC.googleReviewCount} reviews
                </p>
              </div>
            </a>
          )}

          {/* Contact card */}
          <div className="mt-7 rounded-[1.8rem] border border-sand/80 bg-porcelain p-6 sm:p-7">

            <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-copper-text">
              Need personal assistance?
            </p>

            <h3 className="mt-3 font-display text-2xl text-plum">
              Let&apos;s talk.
            </h3>

            <a
              href={CLINIC.phoneHref}
              className="mt-4 flex items-center gap-3 text-base font-semibold text-plum transition-colors hover:text-copper-text"
            >
              <Phone className="h-4 w-4 text-copper-text" />
              {CLINIC.phone}
            </a>

            <div className="mt-6 grid gap-3">

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-plum px-5 py-3 text-xs font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-copper-text"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href={CLINIC.phoneHref}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-sand px-5 py-3 text-xs font-semibold text-plum transition-colors hover:border-copper hover:text-copper-text"
              >
                <Phone className="h-3.5 w-3.5" />
                Call the clinic
              </a>

            </div>
          </div>

          {/* Hours */}
          <div className="mt-6 flex gap-4 px-2">
            <Clock3 className="mt-1 h-5 w-5 shrink-0 text-copper-text" />

            <div className="flex-1">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-plum">
                Opening hours
              </p>

              <div className="mt-3 space-y-2 text-xs text-plum/80">
                {HOURS_GROUPS.map((group) => (
                  <div key={group.label} className="flex justify-between gap-3">
                    <span>{group.label}</span>
                    <span className="font-semibold text-plum">{group.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right: FAQ accordion */}
        <div

          className="min-w-0"
        >
          <div className="mb-7 flex items-center justify-between gap-4 border-b border-sand pb-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.23em] text-copper-text">
              Frequently asked questions
            </p>

            <span className="text-[10px] tracking-widest text-plum/80">
              {String(FAQS.length).padStart(2, "0")} QUESTIONS
            </span>
          </div>

          <Accordion type="single" collapsible defaultValue="faq-0" className="js-only-faq">
            {FAQS.map((item, index) => (
              <AccordionItem
                key={item.question}
                value={`faq-${index}`}
                className="border-b border-sand/90"
              >
                <AccordionTrigger className="gap-5 py-6 font-display text-base leading-snug sm:text-xl">
                  <span className="mr-1 shrink-0 font-sans text-[10px] font-semibold tracking-widest text-copper-text">
                    0{index + 1}
                  </span>

                  <span>{item.question}</span>
                </AccordionTrigger>

                <AccordionContent className="pb-7 pl-8 text-[13px] leading-[1.95] text-plum/80 sm:pl-9 sm:text-sm">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <noscript>
            <div className="divide-y divide-sand">
              {FAQS.map((item) => (
                <details
                  key={item.question}
                  className="py-4"
                >
                  <summary className="min-h-11 cursor-pointer font-display text-lg font-medium text-plum">
                    {item.question}
                  </summary>

                  <p className="pb-4 pt-2 text-sm leading-relaxed text-plum/80">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </noscript>

          {/* Closing prompt */}
          <div className="mt-9 rounded-2xl border border-copper/20 bg-porcelain/70 p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-copper-text" />

              <div>
                <p className="font-display text-lg text-plum">
                  Still have a question?
                </p>

                <p className="mt-1 text-xs leading-6 text-plum/80">
                  Reach out to Elysèa Aesthetic Clinic directly.
                  Our contact details are available above.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
