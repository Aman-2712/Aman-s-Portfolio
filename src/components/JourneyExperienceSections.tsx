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
        className="relative border-b border-edge bg-canvas py-20 sm:py-28 bg-warm-grid"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-crimson-bright">
              05 · Entrepreneurship &amp; Build Structure
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-ink">
              Building <span className="text-crimson-bright">Beyond</span> the
              Classroom.
            </h2>
            <p className="mt-4 text-base text-muted">
              Engineering teaches how systems work. Entrepreneurship,
              freelancing, and motivating people teach who technology matters
              to—and the exact 8-step structure I follow to build anything.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-edge bg-surface p-7 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#4ADE80]">
                  ● LIVE + AEI ENGINE
                </span>
                <a
                  href="https://nexoraedu.co.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-crimson-bright hover:underline"
                >
                  nexoraedu.co.in <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-ink">
                NEXORA
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                EdTech platform we are building to help students, employees, and
                learners grow—featuring Nexora Edu and Adaptive Educational
                Intelligence (AEI).
              </p>
            </div>

            <div className="rounded-2xl border border-edge bg-surface p-7 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-crimson-bright">
                  ● AI HIRING PLATFORM
                </span>
                <span className="font-mono text-[11px] text-muted">
                  B2B PRODUCT
                </span>
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-ink">
                HIRECUE
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                An intelligent AI resume screening and interview platform built
                to help companies evaluate candidates faster and make hiring
                effortless.
              </p>
            </div>

            <div className="rounded-2xl border border-edge bg-surface p-7 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-amber-300">
                  ● CLOTHING BRAND
                </span>
                <span className="font-mono text-[11px] text-muted">
                  BUILDING
                </span>
              </div>
              <h3 className="mt-4 font-heading text-2xl font-bold text-ink">
                THE AURA CLUB
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                An emerging clothing brand focused on minimal aesthetics,
                original embroidery, personalized tees, and future activewear.
              </p>
            </div>
          </div>

          {/* Interactive 8-Step Build Structure Hub (matching Chapters style) */}
          <div className="mt-20">
            <div className="mb-10 flex flex-col items-center text-center">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-crimson-bright">
                My 8-Step Structure
              </p>
              <h3 className="mt-2 font-heading text-2xl sm:text-4xl font-bold tracking-tight text-ink">
                The Process I Follow To{" "}
                <span className="text-crimson-bright">Build Anything</span>.
              </h3>
            </div>

            <JourneyBuildHub />
          </div>
        </div>
      </section>

      {/* SECTION 9: EXPERIENCE, LEADERSHIP — CRIMSON-MIDNIGHT GRADIENT + NAVY SURFACE CARDS */}
      <section
        id="experience"
        className="relative border-b border-white/10 bg-rich-crimson py-24 sm:py-32 text-[#ECE6DB]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                06 · Experience &amp; Leadership
              </p>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#ECE6DB]">
                Practical{" "}
                <span className="text-[#C7BFB1] underline decoration-amber-300/60 underline-offset-8">
                  Collaboration
                </span>{" "}
                &amp; Ownership.
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#C7BFB1]/90">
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
                className="rounded-2xl border border-edge bg-surface p-6 sm:p-7 shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-edge pb-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold text-crimson-bright">
                      <Briefcase className="h-3.5 w-3.5" />
                      <span>{exp.organization}</span>
                    </div>
                    <h3 className="mt-1.5 font-heading text-xl font-bold text-ink">
                      {exp.role}
                    </h3>
                  </div>
                  <span className="rounded-full border border-edge bg-surface-raised px-3 py-1 font-mono text-[11px] font-medium text-muted">
                    {exp.duration}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-stone">
                  {exp.description}
                </p>

                <div className="mt-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                    Responsibilities
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-muted">
                    {exp.responsibilities.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="text-crimson-bright font-bold">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 rounded-xl border border-crimson/25 bg-surface-raised p-3.5">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-crimson-bright">
                    Key Learning
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-ink">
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
        className="relative border-b border-edge bg-canvas py-20 sm:py-28 bg-warm-grid"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-crimson-bright">
                07 · Milestones &amp; Logs
              </p>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                Achievements &amp;{" "}
                <span className="text-crimson-bright">Milestones</span>.
              </h2>
              <p className="mt-2 text-sm text-muted">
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
                      ? "border-crimson bg-crimson text-[#F7F5F0]"
                      : "border-edge bg-surface text-muted hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Interactive Timeline Cards */}
            <div className="lg:col-span-6 relative space-y-3 pl-6 border-l-2 border-crimson/40">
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
                        ? "border-crimson bg-crimson text-[#F7F5F0] shadow-md translate-x-1"
                        : "border-edge bg-surface text-ink hover:border-crimson-bright/60"
                    }`}
                  >
                    {/* Node dot on timeline */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full border-2 border-canvas ${
                        isSelected ? "bg-crimson-bright" : "bg-muted/50"
                      }`}
                    />
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                          isSelected ? "text-amber-200" : "text-crimson-bright"
                        }`}
                      >
                        {entry.verified ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#4ADE80]" />
                        ) : (
                          <Award className="h-3.5 w-3.5" />
                        )}
                        {entry.category}
                      </span>
                      <span
                        className={`font-mono text-[10px] ${
                          isSelected ? "text-[#ECE6DB]/80" : "text-muted"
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
                <div className="flex w-full flex-col justify-between rounded-3xl border border-crimson/35 bg-rich-crimson p-7 sm:p-9 text-[#ECE6DB] shadow-lg">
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
                          <span className="font-mono text-xs text-[#C7BFB1]/85">
                            {spotlightAch.dateOrStage}
                          </span>
                        </div>

                        <h3 className="mt-6 font-heading text-2xl sm:text-3xl font-bold text-[#ECE6DB]">
                          {spotlightAch.title}
                        </h3>
                        <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C7BFB1]">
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
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE6DB] px-4 py-2 font-mono text-xs font-semibold text-[#580B13] transition hover:bg-white"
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
