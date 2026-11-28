import type { Metadata } from "next";
import { ProjectsSection } from "@/components/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects & Ventures — Shaik. Nadeem Ahmed",
  description:
    "Nexora (EdTech & AEI), HireCue AI hiring platform, THE AURA CLUB clothing brand, and real GitHub projects built by @Aman-2712.",
};

export default function ProjectsPage() {
  return <ProjectsSection />;
}
