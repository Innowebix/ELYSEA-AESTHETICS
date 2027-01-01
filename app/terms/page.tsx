import Link from "next/link";

import PolicyPage, {
    List,
    P,
    clinicEmail,
    clinicPhone,
    createPolicyMetadata,
    type PolicySection,
} from "@/components/policy-page";
import { CLINIC } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { COOKIES_PATH, PRIVACY_PATH, TERMS_PATH } from "@/lib/policies";

export const metadata = createPolicyMetadata(
    "Terms and conditions",
    `The terms for using the ${CLINIC.name} website, including medical information, appointment requests, prices and your rights.`,
    TERMS_PATH
);

const SECTIONS: readonly PolicySection[] = [
    {
        id: "about",
        heading: "About these terms",
        body: (
            <>
                <P>
                    This website belongs to {CLINIC.name}, owned and run by{" "}
                    {CLINIC.doctor.name}, at {CLINIC.fullAddress}. By using the website you agree to these
                    terms. If you do not agree, please do not use it.
                </P>
                <P>
                    They cover the website and the requests you send from it. Any
                    treatment you have is agreed with you separately at the clinic.
                </P>
            </>
        ),
    },
    {
        id: "medical",
        heading: "Medical information",
        body: (
            <>
                <P>
                    This website gives general information about the clinic and its
                    services. It is not medical advice and does not replace an
                    examination. Reading it, or sending us a message, does not
                    make you a patient of the clinic.
                </P>
                <P>
                    A treatment listed here may not be suitable for you. The doctor
                    decides that with you after a consultation. Results differ
                    from person to person, and we do not promise any result.
                </P>
                <P>
                    The pictures of treatments are illustrations made with AI. They
                    do not show our patients, staff or results.
                </P>
                <P>
                    Do not use this website or WhatsApp in an emergency. Call 108
                    or go to the nearest hospital.
                </P>
            </>
        ),
    },
    {
        id: "appointments",
        heading: "Appointments",
        body: (
            <>
                <List>
                    <li>
                        The appointment form writes a WhatsApp message. Sending it
                        is a request, not a booking.
                    </li>
                    <li>
                        Your appointment is booked only when the clinic confirms a
                        date and time. Please wait for that before you travel.
                    </li>
                    <li>
                        A confirmed appointment cannot be cancelled. If you cannot
                        come, call {clinicPhone} or send a WhatsApp message as early
                        as you can.
                    </li>
                    <li>
                        If the clinic has to cancel, we will offer you another time
                        or return what you paid for that appointment.
                    </li>
                    <li>
                        If you are under 18, a parent or guardian must make the
                        request.
                    </li>
                </List>
            </>
        ),
    },
    {
        id: "prices",
        heading: "Prices, payment and refunds",
        body: (
            <>
                <P>
                    This website does not list prices or take payments. Ask the
                    clinic for the current price before you decide on a treatment.
                </P>
                <P>
                    The clinic does not give refunds, including for package
                    sessions you choose not to use. Please ask what a package
                    includes before you pay for it.
                </P>
                <P>
                    This does not apply where the law gives you a right to a
                    refund, for example if the clinic does not provide a service
                    you paid for, or the service was deficient.
                </P>
            </>
        ),
    },
    {
        id: "reviews",
        heading: "Patient reviews",
        body: (
            <P>
                Reviews on this website are copied from the clinic&apos;s Google
                listing. They describe one person&apos;s experience and do not
                predict yours. If you wrote one and want it taken down, write to{" "}
                {clinicEmail}.
            </P>
        ),
    },
    {
        id: "fair-use",
        heading: "Using the website fairly",
        body: (
            <>
                <P>Please do not:</P>
                <List>
                    <li>send false requests, or requests in someone else&apos;s name without their permission</li>
                    <li>try to break into, damage or overload the website</li>
                    <li>use it for anything unlawful</li>
                </List>
            </>
        ),
    },
    {
        id: "content",
        heading: "Who owns the content",
        body: (
            <P>
                The clinic&apos;s name, logo, photographs and text belong to the
                clinic or are used with permission. You may read, print and share
                pages for your own use. Ask us before you copy them for a business
                or another website. Reviews belong to the people who wrote them.
            </P>
        ),
    },
    {
        id: "links",
        heading: "Other websites",
        body: (
            <P>
                Links to WhatsApp, Google and other websites are there for your
                convenience. We do not control those websites, and their own terms
                apply when you use them.
            </P>
        ),
    },
    {
        id: "responsibility",
        heading: "Our responsibility",
        body: (
            <>
                <P>
                    We try to keep this website correct and available, but it may
                    sometimes be out of date or offline. Please confirm opening
                    hours and anything else important with the clinic before you
                    rely on it. As far as the law allows, we are not responsible
                    for loss caused by relying only on general information here, or
                    by the website being unavailable.
                </P>
                <P>
                    Nothing in these terms limits our responsibility for the care
                    we give you, for negligence, or for anything else the law does
                    not let us limit. It does not reduce your rights as a consumer.
                </P>
            </>
        ),
    },
    {
        id: "privacy",
        heading: "Your information",
        body: (
            <P>
                The <Link href={PRIVACY_PATH}>privacy policy</Link> explains how we
                handle your information, and the{" "}
                <Link href={COOKIES_PATH}>cookie policy</Link> lists what this
                website saves in your browser.
            </P>
        ),
    },
    {
        id: "law",
        heading: "Complaints and the law",
        body: (
            <>
                <P>
                    If something is wrong, please tell us first. Write to{" "}
                    {clinicEmail} or call {clinicPhone}. Complaints about your
                    personal information go to the Grievance Officer named in the{" "}
                    <Link href={`${PRIVACY_PATH}#complaints`}>privacy policy</Link>.
                </P>
                <P>
                    Indian law applies to these terms, and the courts in{" "}
                    {CLINIC.cityRegion} can hear disputes about them. You can still
                    take a complaint to the consumer commission for the place where
                    you live or work.
                </P>
            </>
        ),
    },
    {
        id: "changes",
        heading: "Changes to these terms",
        body: (
            <P>
                If we change these terms, we will update this page and the date at
                the top. The new terms apply from that date.
            </P>
        ),
    },
];

export default function TermsPage() {
    return (
        <PolicyPage
            title="Terms and conditions"
            introduction="What you can expect from this website, and what we ask of you when you use it."
            pathname={TERMS_PATH}
            image={CLINIC_MEDIA.receptionWide}
            sections={SECTIONS}
        />
    );
}
