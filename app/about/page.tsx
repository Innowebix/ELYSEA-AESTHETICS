import type { Metadata } from "next";
import Story from "@/components/story";

export const metadata: Metadata = {
    title: "About Us | Elysèa Aesthetic Clinic",
};

export default function Page() {
    return (
        <div className="pt-20">
            <h1 className="sr-only">About Us</h1>
            <Story />
        </div>
    );
}
