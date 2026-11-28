"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import {
  ACHIEVEMENTS,
  AchievementEntry,
  EXPERIENCE_ENTRIES,
} from "@/data/portfolio";
import { JourneyBuildHub } from "./JourneyBuildHub";

const ACH_FILTERS: Array<"All" | AchievementEntry["category"]> = [
  "All",
  "Venture",
  "Milestone",
  "Hackathon",
  "Certification",
];

export function JourneyExperienceSections() {
  const [achFilter, setAchFilter] = useState<
    "All" | AchievementEntry["category"]
  >("All");
  const [selectedAchId, setSelectedAchId] = useState<string>(
    ACHIEVEMENTS[0]?.id || ""
  );

  const visibleAchievements =
    achFilter === "All"
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((a) => a.category === achFilter);

  const spotlightAch =
    visibleAchievements.find((a) => a.id === selectedAchId) ||
    visibleAchievements[0] ||
    ACHIEVEMENTS[0];

  return (
    <>
      {/* SECTION 8: ENTREPRENEURSHIP & 8-STEP BUILD STRUCTURE */}
      <section
        id="journey"
        className="relative border-b border-[#1A1414]/10 bg-[#ECE9E2] py-20 sm:py-28 bg-warm-grid"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7A121D]">
              05 · Entrepreneurship &amp; Build Structure
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#1A1414]">
              Building <span className="text-[#7A121D]">Beyond</span> the
              Classroom.
            </h2>
            <p className="mt-4 text-base text-[#5A504B]">
              Engineering teaches how systems work. Entrepreneurship,
              freelancing, and motivating people teach who technology matters
              to—and the exact 8-step structure I follow to build anything.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-[#1A1414]/10 bg-[#F7F5F0] p-7 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#15803D]">
                  ● LIVE + AEI ENGINE
                </span>
                <a
                  href="https://nexoraedu.co.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-[#7A121D] hover:underline"
                >
                  nexoraedu.co.in <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-[#1A1414]">
                NEXORA
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A504B]">
                EdTech platform we are building to help students, employees, and
                learners grow—featuring Nexora Edu and Adaptive Educational
                Intelligence (AEI).
              </p>
            </div>

            <div className="rounded-2xl border border-[#1A1414]/10 bg-[#F7F5F0] p-7 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#7A121D]">
                  ● AI HIRING PLATFORM
                </span>
                <span className="font-mono text-[11px] text-[#5A504B]/70">
                  B2B PRODUCT
                </span>
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-[#1A1414]">
                HIRECUE
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A504B]">
                An intelligent AI resume screening and interview platform built
                to help companies evaluate candidates faster and make hiring
                effortless.
              </p>
            </div>

            <div className="rounded-2xl border border-[#1A1414]/10 bg-[#F7F5F0] p-7 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#9A5B13]">
                  ● CLOTHING BRAND
                </span>
                <span className="font-mono text-[11px] text-[#5A504B]/70">
                  BUILDING
                </span>
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-[#1A1414]">
                THE AURA CLUB
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5A504B]">
                An emerging clothing brand focused on minimal aesthetics,
                original embroidery, personalized tees, and future activewear.
              </p>
            </div>
          </div>

          {/* Interactive 8-Step Build Structure Hub (matching Chapters style) */}
          <div className="mt-20">
            <div className="mb-10 flex flex-col items-center text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7A121D]">
                My 8-Step Structure
              </p>
              <h3 className="mt-2 font-heading text-2xl sm:text-4xl font-bold tracking-tight text-[#1A1414]">
                The Process I Follow To{" "}
                <span className="text-[#7A121D]">Build Anything</span>.
              </h3>
            </div>

            <JourneyBuildHub />
          </div>
        </div>
      </section>

      {/* SECTION 9: EXPERIENCE, LEADERSHIP — PLAIN RICH DARK RED GRADIENT + WARM GREY CARDS */}
      <section
        id="experience"
        className="relative border-b border-white/10 bg-rich-crimson py-24 sm:py-32 text-[#F7F5F0]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                06 · Experience &amp; Leadership
              </p>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#F7F5F0]">
                Practical{" "}
                <span className="text-[#ECE9E2] underline decoration-amber-300/60 underline-offset-8">
                  Collaboration
                </span>{" "}
                &amp; Ownership.
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#E3DFD6]/85">
              Real founder ownership and venture execution—focused cleanly on
              what we are actively building.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {EXPERIENCE_ENTRIES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rounded-2xl border border-[#1A1414]/10 bg-[#F7F5F0] p-6 sm:p-7 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#1A1414]/10 pb-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-[#7A121D]">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.organization}</span>
                    </div>
                    <h3 className="mt-1.5 font-heading text-xl font-bold text-[#1A1414]">
                      {exp.role}
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#1A1414]/10 bg-[#ECE9E2] px-3 py-1 font-mono text-[11px] font-medium text-[#5A504B]">
                    {exp.duration}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#433B37]">
                  {exp.description}
                </p>

                <div className="mt-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A504B]">
                    Responsibilities
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#5A504B]">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-[#7A121D] font-bold">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 rounded-xl border border-[#7A121D]/15 bg-[#ECE9E2]/80 p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#7A121D]">
                    Key Learning
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-[#1A1414]">
                    {exp.keyLearning}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: INTERACTIVE ACHIEVEMENTS & MILESTONES */}
      <section
        id="achievements"
        className="relative border-b border-[#1A1414]/10 bg-[#ECE9E2] py-20 sm:py-28 bg-warm-grid"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7A121D]">
                07 · Milestones &amp; Logs
              </p>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#1A1414]">
                Achievements &amp;{" "}
                <span className="text-[#7A121D]">Milestones</span>.
              </h2>
              <p className="mt-2 text-sm text-[#5A504B]">
                Click any milestone node to inspect details and filter by stage.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {ACH_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setAchFilter(cat);
                    const nextFirst =
                      cat === "All"
                        ? ACHIEVEMENTS[0]
                        : ACHIEVEMENTS.find((a) => a.category === cat);
                    if (nextFirst) setSelectedAchId(nextFirst.id);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-medium transition cursor-pointer touch-manipulation ${
                    achFilter === cat
                      ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0]"
                      : "border-[#1A1414]/12 bg-[#F7F5F0] text-[#5A504B] hover:text-[#1A1414]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Interactive Timeline Cards */}
            <div className="lg:col-span-6 relative space-y-3 pl-6 border-l-2 border-[#7A121D]/30">
              {visibleAchievements.map((entry) => {
                const isSelected = spotlightAch?.id === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => setSelectedAchId(entry.id)}
                    onMouseEnter={() => setSelectedAchId(entry.id)}
                    aria-pressed={isSelected}
                    className={`relative w-full text-left rounded-2xl border p-4 sm:p-5 transition-all cursor-pointer touch-manipulation ${
                      isSelected
                        ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0] shadow-md translate-x-1"
                        : "border-[#1A1414]/12 bg-[#F7F5F0] text-[#1A1414] hover:border-[#7A121D]/55"
                    }`}
                  >
                    {/* Node dot on timeline */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-[#ECE9E2] ${
                        isSelected ? "bg-[#7A121D]" : "bg-[#1A1414]/30"
                      }`}
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                          isSelected ? "text-amber-200" : "text-[#7A121D]"
                        }`}
                      >
                        {entry.verified ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#22C55E]" />
                        ) : (
                          <Award className="h-3.5 w-3.5" />
                        )}
                        {entry.category}
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          isSelected ? "text-[#E3DFD6]/80" : "text-[#5A504B]"
                        }`}
                      >
                        {entry.dateOrStage}
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading text-base sm:text-lg font-bold">
                      {entry.title}
                    </h3>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Milestone Spotlight */}
            {spotlightAch && (
              <div className="lg:col-span-6 flex">
                <div className="flex w-full flex-col justify-between rounded-3xl border border-[#7A121D]/25 bg-rich-crimson p-7 sm:p-9 text-[#F7F5F0] shadow-lg">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={spotlightAch.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="flex h-full flex-col justify-between gap-6"
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-200">
                            {spotlightAch.verified
                              ? "● Verified Milestone"
                              : "Editable Log Slot"}
                          </span>
                          <span className="font-mono text-xs text-[#E3DFD6]/80">
                            {spotlightAch.dateOrStage}
                          </span>
                        </div>

                        <h3 className="mt-6 font-heading text-2xl sm:text-3xl font-bold text-[#F7F5F0]">
                          {spotlightAch.title}
                        </h3>
                        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#E3DFD6]/90">
                          {spotlightAch.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                        <span className="font-mono text-xs text-amber-200">
                          Category: {spotlightAch.category}
                        </span>
                        {spotlightAch.id === "ach-nexora-live" && (
                          <a
                            href="https://nexoraedu.co.in"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE9E2] px-4 py-2 font-mono text-xs font-semibold text-[#5C0E16] transition hover:bg-white"
                          >
                            Visit nexoraedu.co.in{" "}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 11: MY PHILOSOPHY (DEEP OXBLOOD GRADIENT BAND) */}
      <section
        id="philosophy"
        className="relative overflow-hidden bg-deep-oxblood py-28 sm:py-36 text-[#F7F5F0]"
      >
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
            Every product, every freelance engagement, every story, and every new
            idea is an opportunity to create real impact.
          </p>
        </div>
      </section>
    </>
  );
}
