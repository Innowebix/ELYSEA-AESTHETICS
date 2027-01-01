import Link from "next/link";

import PhotoHero, { heroButton, heroLink } from "@/components/photo-hero";
import { CLINIC_MEDIA } from "@/lib/clinic-media";

export default function NotFound() {
    return (
        <PhotoHero
            src={CLINIC_MEDIA.logoWall}
            position="54% 100%"
            title="Page not found"
        >
            <p>
                The page you are looking for may have moved or may no longer be
                available. You can still explore our clinic and treatments.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-2">
                <Link href="/" className={heroButton}>
                    Back to home
                </Link>
                <Link href="/treatments" className={heroLink}>
                    Explore treatments
                </Link>
            </div>
        </PhotoHero>
    );
}
