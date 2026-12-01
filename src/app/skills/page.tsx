import type { Metadata } from "next";
import { SkillsTree } from "@/components/SkillsTree";

export const metadata: Metadata = {
  title: "Skill Tree & Tech Stack — Shaik. Nadeem Ahmed",
  description:
    "Interactive n8n-style node tree of Next.js, React.js, HTML & CSS, TypeScript, Python, AI Builder, and Product Engineering.",
};

export default function SkillsPage() {
  return (
    <section className="bg-canvas py-20 sm:py-28 bg-warm-grid">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-crimson-bright">
              03 · Interactive n8n Skill Tree
            </p>
            <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-bold tracking-tight text-ink">
              Technical{" "}
              <span className="text-crimson-bright">Skill Tree</span> &amp;
              Workflow Stack.
            </h1>
          </div>
          <p className="max-w-md text-sm text-muted">
            Structured like an interactive n8n workflow—hover or click any skill
            node to trace its branch and inspect how I build with it.
          </p>
        </div>

        <SkillsTree />
      </div>
    </section>
  );
}
