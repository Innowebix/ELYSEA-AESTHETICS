import Link from "next/link";

import { AnalyticsChoiceControl } from "@/components/analytics-consent";
import PolicyPage, {
    List,
    Outside,
    P,
    Records,
    clinicEmail,
    createPolicyMetadata,
    type PolicySection,
} from "@/components/policy-page";
import { CLINIC } from "@/lib/clinic";
import { CLINIC_MEDIA } from "@/lib/clinic-media";
import { COOKIES_PATH, PRIVACY_PATH } from "@/lib/policies";

export const metadata = createPolicyMetadata(
    "Cookie policy",
    `The cookies the ${CLINIC.name} website uses, what each one does, how long it lasts, and how to turn Google Analytics on or off.`,
    COOKIES_PATH
);

const SECTIONS: readonly PolicySection[] = [
    {
        id: "what",
        heading: "What cookies are",
        body: (
            <P>
                A cookie is a small file that a website saves in your browser.
                Websites can also save short notes there in other ways. This page
                lists everything this website saves, whichever way it does it.
            </P>
        ),
    },
    {
        id: "choice",
        heading: "Your choice",
        body: (
            <>
                <P>
                    Google Analytics is the only optional part. It stays off until
                    you press Accept, and every page works the same if you
                    decline. You can change your answer here at any time. Turning
                    it off also removes its cookies.
                </P>
                <AnalyticsChoiceControl />
            </>
        ),
    },
    {
        id: "analytics",
        heading: "Saved only if you accept",
        body: (
            <>
                <P>
                    Google Analytics shows us which pages people use, so that we
                    can improve the website. Google receives the information.
                </P>
                <Records
                    items={[
                        {
                            name: "_ga",
                            facts: [
                                ["Type", "Cookie"],
                                ["Purpose", "Gives your browser a random number, to tell one visitor from another"],
                                ["Lasts", "Up to two years, or less if your browser limits it"],
                            ],
                        },
                        {
                            name: "_ga_CP98RJM16B",
                            facts: [
                                ["Type", "Cookie"],
                                ["Purpose", "Keeps track of your current visit"],
                                ["Lasts", "Up to two years, or less if your browser limits it"],
                            ],
                        },
                    ]}
                />
                <P>
                    The{" "}
                    <Link href={`${PRIVACY_PATH}#collect`}>privacy policy</Link>{" "}
                    lists what Google Analytics records, including what happens
                    when you tap a WhatsApp link.
                </P>
            </>
        ),
    },
    {
        id: "needed",
        heading: "Always saved",
        body: (
            <>
                <P>
                    These two notes make the website work as you expect. They hold
                    no information about you and are not sent to anyone.
                </P>
                <Records
                    items={[
                        {
                            name: "elysea-analytics",
                            facts: [
                                ["Type", "Local storage"],
                                ["Purpose", "Remembers whether you accepted or declined Google Analytics, so we do not ask on every page"],
                                ["Lasts", "Until you clear your browser data"],
                            ],
                        },
                        {
                            name: "elysea-overture",
                            facts: [
                                ["Type", "Session storage"],
                                ["Purpose", "Makes the opening screen play only once"],
                                ["Lasts", "Until you close the tab"],
                            ],
                        },
                    ]}
                />
            </>
        ),
    },
    {
        id: "others",
        heading: "Cookies from other companies",
        body: (
            <>
                <P>
                    We do not use advertising cookies. Other companies may set
                    their own cookies when you choose to use their services:
                </P>
                <List>
                    <li>
                        <strong>Google Maps</strong>, when you open the map on the
                        contact page. It does not load before that.{" "}
                        <Outside href="https://policies.google.com/privacy">
                            Google&apos;s privacy policy
                        </Outside>
                    </li>
                    <li>
                        <strong>WhatsApp and Google</strong>, when you follow a
                        link to their websites.{" "}
                        <Outside href="https://www.whatsapp.com/legal/privacy-policy">
                            WhatsApp&apos;s privacy policy
                        </Outside>
                    </li>
                </List>
            </>
        ),
    },
    {
        id: "browser",
        heading: "Blocking cookies in your browser",
        body: (
            <P>
                Your browser&apos;s privacy settings let you see, delete or block
                cookies for any website. Google also offers{" "}
                <Outside href="https://tools.google.com/dlpage/gaoptout">
                    an add-on that turns Google Analytics off
                </Outside>{" "}
                on every website you visit. If you clear your browser data, we
                will ask for your choice again.
            </P>
        ),
    },
    {
        id: "questions",
        heading: "Questions and changes",
        body: (
            <P>
                Write to {clinicEmail} with any question about this page. If we
                start using a new cookie, we will list it here first, and ask you
                before using it unless the website cannot work without it.
            </P>
        ),
    },
];

export default function CookiesPage() {
    return (
        <PolicyPage
            title="Cookie policy"
            introduction="What this website saves in your browser, why, and how to turn it off."
            pathname={COOKIES_PATH}
            image={CLINIC_MEDIA.receptionPortrait}
            position="50% 24%"
            sections={SECTIONS}
        />
    );
}
