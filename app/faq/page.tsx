import type { Metadata } from "next";
import Faq from "@/components/faq";

export const metadata: Metadata = {
    title: "Frequently Asked Questions | Elysèa Aesthetic Clinic",
};

export default function Page() {
    return (
        <div className="pt-20">
            <h1 className="sr-only">Frequently Asked Questions</h1>
            <Faq />
        </div>
    );
}
