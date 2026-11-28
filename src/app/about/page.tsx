import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { InterestsSection } from "@/components/InterestsSection";

export const metadata: Metadata = {
  title: "About & Philosophy — Shaik. Nadeem Ahmed",
  description:
    "Third-year engineering student, Co-founder & Product Builder at Nexora, areas of interest, and builder philosophy.",
};

export default function AboutPage() {
  return (
    <>
      <AboutSection />
      <InterestsSection />
    </>
  );
}
