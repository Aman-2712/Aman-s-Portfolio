"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BrainCircuit,
  Code2,
  Compass,
  Layers,
  Rocket,
  Sparkles,
  Users,
} from "lucide-react";
import { INTEREST_CARDS } from "@/data/portfolio";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  "software-dev": Code2,
  ai: BrainCircuit,
  entrepreneurship: Rocket,
  "product-building": Layers,
  "research-innovation": Compass,
  "leadership-collab": Users,
};

const DISCIPLINE_DEPTH: Record<
  string,
  { focusNote: string; appliedWork: string }
> = {
  "software-dev": {
    focusNote:
      "Designing fast, responsive multi-page interfaces and clean state flows using Next.js App Router, React.js, TypeScript, HTML/CSS, and Python.",
    appliedWork: "Nexora Edu, RecruitiX-App, & Portfolio Architecture",
  },
  ai: {
    focusNote:
      "Wiring practical AI agents, prompt-grounded assistants, and connected n8n workflows that reduce friction for real users and teams.",
    appliedWork: "HireCue AI, MiOs AI, & Adaptive Educational Intelligence (AEI)",
  },
  entrepreneurship: {
    focusNote:
      "Validating user problems early, shaping clear positioning, and turning raw startup concepts into real platforms and brands.",
    appliedWork: "Co-founder @ Nexora · Founder @ THE AURA CLUB",
  },
  "product-building": {
    focusNote:
      "Following an 8-step product process—from identifying friction and drafting PRDs to launching MVPs and iterating on feedback.",
    appliedWork: "Nexora, HireCue & Client Freelance Builds",
  },
  "research-innovation": {
    focusNote:
      "Stress-testing drawbacks, exploring edge cases, and connecting software, AI, and hardware ideas into cohesive systems.",
    appliedWork: "Aquasentinel V1.0 & AEI Research Roadmap",
  },
  "leadership-collab": {
    focusNote:
      "Working directly with freelance clients and founders to ship products while motivating builders online via @thesigmagrind_.",
    appliedWork: "Freelance Product Builds & Motivational Content",
  },
};

export function InterestsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentCard = INTEREST_CARDS[activeIdx];
  const ActiveIcon = ICON_MAP[currentCard.id] || Code2;
  const depth =
    DISCIPLINE_DEPTH[currentCard.id] || DISCIPLINE_DEPTH["software-dev"];

  return (
    <>
      <section
        id="interests"
        className="relative border-b border-[#1A1414]/10 bg-[#ECE9E2] py-24 sm:py-32 bg-warm-grid"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7A121D]">
                02 · What I Do
              </p>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#1A1414]">
                Areas of <span className="text-[#7A121D]">Interest</span> &amp;
                Exploration.
              </h2>
              <p className="mt-4 text-base text-[#5A504B]">
                Select any discipline below to explore how I connect code,
                AI, startups, freelancing, and motivation in practice.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((prev) =>
                    prev === 0 ? INTEREST_CARDS.length - 1 : prev - 1
                  )
                }
                aria-label="Previous discipline"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1414]/15 bg-[#F7F5F0] text-[#1A1414] transition hover:border-[#7A121D] hover:text-[#7A121D] cursor-pointer touch-manipulation"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <span className="rounded-full border border-[#1A1414]/12 bg-[#F7F5F0] px-3.5 py-1.5 font-mono text-xs font-bold text-[#7A121D]">
                0{activeIdx + 1} / 0{INTEREST_CARDS.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((prev) => (prev + 1) % INTEREST_CARDS.length)
                }
                aria-label="Next discipline"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1414]/15 bg-[#F7F5F0] text-[#1A1414] transition hover:border-[#7A121D] hover:text-[#7A121D] cursor-pointer touch-manipulation"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Interactive Split Exploration Console */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Selector Column (6 Disciplines) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {INTEREST_CARDS.map((card, idx) => {
                const Icon = ICON_MAP[card.id] || Code2;
                const active = idx === activeIdx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    onMouseEnter={() => setActiveIdx(idx)}
                    aria-pressed={active}
                    className={`group flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all cursor-pointer touch-manipulation ${
                      active
                        ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0] shadow-md lg:translate-x-1.5"
                        : "border-[#1A1414]/12 bg-[#F7F5F0] text-[#1A1414] hover:border-[#7A121D]/55"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          active
                            ? "bg-[#ECE9E2] text-[#5C0E16]"
                            : "bg-[#ECE9E2] text-[#7A121D] border border-[#7A121D]/15"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <span
                          className={`block font-mono text-[10px] font-bold tracking-wider ${
                            active ? "text-amber-200" : "text-[#7A121D]"
                          }`}
                        >
                          {card.index}
                        </span>
                        <span className="block truncate font-heading text-sm sm:text-base font-bold">
                          {card.title}
                        </span>
                      </div>
                    </div>

                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                        active ? "bg-amber-300" : "bg-[#7A121D]/25"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Spotlight Card (Rich Dark Red Gradient) */}
            <div className="lg:col-span-7 flex">
              <div className="flex w-full flex-col justify-between rounded-3xl border border-[#7A121D]/30 bg-rich-crimson p-7 sm:p-10 text-[#F7F5F0] shadow-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentCard.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-full flex-col justify-between gap-8"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-200">
                          <ActiveIcon className="h-3.5 w-3.5 text-amber-300" />
                          Discipline {currentCard.index}
                        </span>

                        <div className="flex flex-wrap gap-1.5">
                          {currentCard.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-[10px] text-[#ECE9E2]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h3 className="mt-6 font-heading text-3xl sm:text-4xl font-bold text-[#F7F5F0]">
                        {currentCard.title}
                      </h3>

                      <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#E3DFD6]">
                        {currentCard.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-white/15 pt-6">
                      <div className="rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-5">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                          In Practice
                        </p>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#E3DFD6]/90">
                          {depth.focusNote}
                        </p>
                      </div>

                      <div className="rounded-2xl border border-white/15 bg-white/5 p-4 sm:p-5">
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                          Applied Across
                        </p>
                        <p className="mt-2 text-xs sm:text-sm font-medium leading-relaxed text-[#F7F5F0]">
                          {depth.appliedWork}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="relative overflow-hidden bg-deep-oxblood py-28 sm:py-36 text-[#F7F5F0]">
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 md:pl-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F7F5F0]/20 bg-white/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-200">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Builder Ethos
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55 }}
            className="mt-8 font-heading text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F7F5F0] leading-[1.06]"
          >
            LEARN. EXPERIMENT.{" "}
            <span className="text-amber-300">BUILD.</span> REPEAT.
          </motion.h2>

          <p className="mx-auto mt-8 max-w-2xl text-base sm:text-lg leading-relaxed text-[#E3DFD6]/85">
            I believe the best way to understand something is to build with it.
            Every project, every experiment, every failure, and every new idea
            is an opportunity to learn something meaningful.
          </p>
        </div>
      </section>
    </>
  );
}
