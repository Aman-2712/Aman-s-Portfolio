import type { Metadata } from "next";
import { ContactView } from "@/components/ContactView";

export const metadata: Metadata = {
  title: "Socials & Contact — Shaik. Nadeem Ahmed",
  description:
    "Connect on LinkedIn, GitHub, X, Instagram, or send a direct message.",
};

export default function ContactPage() {
  return <ContactView />;
}
