import type { Metadata } from "next";
import Results from "@/components/results";

export const metadata: Metadata = {
    title: "Our Clinic | Elysèa Aesthetic Clinic",
};

export default function Page() {
    return (
        <div className="pt-20">
            <h1 className="sr-only">Our Clinic</h1>
            <Results />
        </div>
    );
}
