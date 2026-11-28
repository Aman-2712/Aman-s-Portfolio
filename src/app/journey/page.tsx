import type { Metadata } from "next";
import { JourneyExperienceSections } from "@/components/JourneyExperienceSections";

export const metadata: Metadata = {
  title: "Journey, Experience & Milestones — Shaik. Nadeem Ahmed",
  description:
    "Building beyond the classroom: Nexora, THE AURA CLUB, practical leadership, and verified milestones.",
};

export default function JourneyPage() {
  return <JourneyExperienceSections />;
}
