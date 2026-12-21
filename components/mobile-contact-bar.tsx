import Link from "next/link";
import { CalendarDays, MapPin, MessageCircle, Phone } from "lucide-react";
import { CLINIC, createWhatsAppUrl } from "@/lib/clinic";

const action = "flex min-h-14 flex-col items-center justify-center gap-1 text-xs font-semibold";

export default function MobileContactBar() {
    return (
        <nav
            aria-label="Clinic contact and appointments"
            className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-plum/10 bg-cream pb-[env(safe-area-inset-bottom)] text-plum md:hidden"
        >
            <a href={CLINIC.phoneHref} className={action}>
                <Phone size={20} aria-hidden />
                Call
            </a>
            <a href={createWhatsAppUrl()} className={action}>
                <MessageCircle size={20} aria-hidden />
                WhatsApp
            </a>
            <Link href="/contact#appointment" className={`${action} bg-plum text-cream`}>
                <CalendarDays size={20} aria-hidden />
                Book
            </Link>
            <a href={CLINIC.mapsDirectionsUrl} className={action}>
                <MapPin size={20} aria-hidden />
                Directions
            </a>
        </nav>
    );
}
