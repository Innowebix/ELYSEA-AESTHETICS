import Link from "next/link";

import { AnalyticsChoiceControl } from "@/components/analytics-consent";
import PolicyPage, {
    List,
    Outside,
    P,
    Subheading,
    clinicEmail,
    clinicPhone,
    createPolicyMetadata,
    type PolicySection,
} from "@/components/policy-page";
import { CLINIC } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { COOKIES_PATH, PRIVACY_PATH } from "@/lib/policies";

export const metadata = createPolicyMetadata(
    "Privacy policy",
    `What the ${CLINIC.name} website collects, who receives it, how long it is kept, and how to ask for a copy, a correction or removal.`,
    PRIVACY_PATH
);

const SECTIONS: readonly PolicySection[] = [
    {
        id: "who",
        heading: "Who this policy is from",
        body: (
            <>
                <P>
                    This website belongs to {CLINIC.name}, owned and run by{" "}
                    {CLINIC.doctor.name}, at {CLINIC.fullAddress}.
                </P>
                <P>
                    The policy covers this website and the enquiries you send
                    from it. It does not describe the medical records the clinic
                    makes when you become a patient. Ask at the clinic about
                    those.
                </P>
            </>
        ),
    },
    {
        id: "collect",
        heading: "What we collect",
        body: (
            <>
                <Subheading>When you contact us</Subheading>
                <P>
                    If you message, call or email, we receive your phone number
                    or email address, your name if you give it, and whatever you
                    tell us. That may include details about your skin, hair or
                    health, which the law treats as sensitive. You decide what to
                    share. Please do not send medical reports or photographs
                    unless the clinic asks for them.
                </P>
                <P>
                    The appointment form only writes a WhatsApp message for you.
                    The website does not store your choices, and the clinic
                    receives nothing until you press send in WhatsApp.
                </P>

                <Subheading>When you browse</Subheading>
                <P>
                    If you accept, we use Google Analytics, loaded through Google
                    Tag Manager, to see how the website is used. If you decline,
                    it does not load. When it is on, it records:
                </P>
                <List>
                    <li>
                        the pages you open, including treatment pages, how far
                        you scroll, and the site that sent you here
                    </li>
                    <li>
                        your device, browser, screen size, language and
                        approximate location
                    </li>
                    <li>
                        a random number, kept in a cookie, that recognises your
                        browser when you return
                    </li>
                    <li>
                        the links you tap that lead to other websites. A WhatsApp
                        link contains the message we wrote for you, so Google
                        Analytics also receives that wording, including the
                        treatment, day and time you chose. It does not receive
                        anything you type in WhatsApp.
                    </li>
                </List>
                <P>
                    The company that hosts the website also receives your IP
                    address and browser details, as every web host does, to
                    deliver the pages and keep the site secure.
                </P>
                <P>
                    Words you type into the search boxes on this website stay in
                    your browser. There are no accounts and no online payments.
                </P>
            </>
        ),
    },
    {
        id: "why",
        heading: "Why we use it",
        body: (
            <>
                <List>
                    <li>
                        Your contact details and message: to answer you and
                        arrange an appointment.
                    </li>
                    <li>
                        Browsing information: to learn which pages people use and
                        improve the website.
                    </li>
                    <li>
                        Hosting information: to deliver the website and protect
                        it from misuse.
                    </li>
                </List>
                <P>
                    We do not sell information about visitors, clients or
                    patients. This website has no advertising trackers.
                </P>
            </>
        ),
    },
    {
        id: "who-receives",
        heading: "Who receives it",
        body: (
            <>
                <P>
                    At the clinic, enquiries are read by {CLINIC.doctor.name}.
                    These companies also handle information for us or receive it
                    when you use their service:
                </P>
                <List>
                    <li>
                        <strong>Google</strong> provides the website analytics,
                        the clinic&apos;s email and the map. The map on the
                        contact page loads only after you ask for it.{" "}
                        <Outside href="https://policies.google.com/privacy">
                            Google&apos;s privacy policy
                        </Outside>
                    </li>
                    <li>
                        <strong>WhatsApp</strong> carries the messages you send
                        us there.{" "}
                        <Outside href="https://www.whatsapp.com/legal/privacy-policy">
                            WhatsApp&apos;s privacy policy
                        </Outside>
                    </li>
                    <li>
                        <strong>Vercel</strong> hosts the website.{" "}
                        <Outside href="https://vercel.com/legal/privacy-notice">
                            Vercel&apos;s privacy notice
                        </Outside>
                    </li>
                </List>
                <P>
                    These companies may store information outside India. We may
                    also have to share information when a law or a court requires
                    it.
                </P>
            </>
        ),
    },
    {
        id: "cookies",
        heading: "Cookies and how to refuse them",
        body: (
            <>
                <P>
                    Google Analytics uses two cookies, and only if you accept. If
                    you decline, or turn it off later, they are not used and any
                    already set are removed. Every page works either way.
                </P>
                <AnalyticsChoiceControl />
                <P>
                    The <Link href={COOKIES_PATH}>cookie policy</Link> lists
                    everything this website saves in your browser, what it is for
                    and how long it lasts.
                </P>
            </>
        ),
    },
    {
        id: "how-long",
        heading: "How long we keep it",
        body: (
            <>
                <List>
                    <li>
                        <strong>Enquiries:</strong> 30 days, whether or not you
                        become a patient.
                    </li>
                    <li>
                        <strong>Google Analytics information about your visits:</strong>{" "}
                        14 months at most, counted from your latest visit.
                    </li>
                </List>
                <P>
                    If you become a patient, your medical records are separate from
                    your enquiry. The 30 days do not apply to them. The clinic keeps
                    them for as long as the law and the doctor&apos;s professional
                    rules require.
                </P>
            </>
        ),
    },
    {
        id: "protect",
        heading: "How we protect it",
        body: (
            <P>
                The website uses an encrypted connection and has no database of
                enquiries. Messages and emails stay in the clinic&apos;s own
                WhatsApp, phone and email accounts.
            </P>
        ),
    },
    {
        id: "rights",
        heading: "What you can ask for",
        body: (
            <>
                <P>You can ask us at any time to:</P>
                <List>
                    <li>show you the information we hold about you</li>
                    <li>correct or update it</li>
                    <li>
                        delete it, unless a law requires us to keep it
                    </li>
                    <li>
                        stop using it, by withdrawing your consent. We may then be
                        unable to answer your enquiry or arrange an appointment.
                    </li>
                </List>
                <P>
                    Write to {clinicEmail} and tell us the phone number or email
                    address you used, so that we can find your messages. If a
                    review of yours appears on this website and you want it taken
                    down, write to the same address.
                </P>
            </>
        ),
    },
    {
        id: "children",
        heading: "Children",
        body: (
            <P>
                If you are under 18, please ask a parent or guardian to contact
                the clinic for you.
            </P>
        ),
    },
    {
        id: "complaints",
        heading: "Questions and complaints",
        body: (
            <>
                <P>
                    Our Grievance Officer is {CLINIC.doctor.name}. Write to {clinicEmail},
                    call {clinicPhone}, or write to the clinic&apos;s address above. We
                    will resolve your complaint within one month of receiving it.
                </P>
                <P>
                    This policy is written under the Information Technology Act,
                    2000 and its 2011 rules on sensitive personal information.
                    The main duties in the Digital Personal Data Protection Act,
                    2023 begin in May 2027. From then, if we have not settled your
                    complaint, you can take it to the Data Protection Board of
                    India.
                </P>
            </>
        ),
    },
    {
        id: "changes",
        heading: "Changes to this policy",
        body: (
            <P>
                If we change how we use your information, we will update this
                page and the date at the top.
            </P>
        ),
    },
];

export default function PrivacyPage() {
    return (
        <PolicyPage
            title="Privacy policy"
            introduction="What this website collects, who receives it, and how to ask us to correct or delete it."
            pathname={PRIVACY_PATH}
            image={CLINIC_MEDIA.logoWall}
            position="50% 40%"
            sections={SECTIONS}
        />
    );
}
