import type { Metadata } from "next";
import Treatments from "@/components/treatments";

export const metadata: Metadata = {
    title: "Treatments & Services | Elysèa Aesthetic Clinic",
};

export default function Page() {
    return (
        <div className="pt-20">
            <h1 className="sr-only">Treatments & Services</h1>
            <Treatments />
        </div>
    );
}
