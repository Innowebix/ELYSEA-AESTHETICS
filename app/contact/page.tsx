import type { Metadata } from "next";
import Visit from "@/components/visit";

export const metadata: Metadata = {
    title: "Contact Us | Elysèa Aesthetic Clinic",
};

export default function Page() {
    return (
        <div className="pt-20">
            <h1 className="sr-only">Contact Us</h1>
            <Visit />
        </div>
    );
}
