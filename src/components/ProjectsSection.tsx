"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_IDENTITY } from "@/data/portfolio";
import { ProjectsHub } from "./ProjectsHub";

const VENTURE_SLIDES = [
  {
    id: "nexora",
    tag: "PROJECT 01 · NEXORA",
    category: "EdTech Platform · Flagship AEI",
    role: PORTFOLIO_IDENTITY.nexoraRole,
    statusLabel: "NEXORA EDU: LIVE · AEI: BUILDING",
    statusTone: "live",
    headline: "Nexora — EdTech & Adaptive Educational Intelligence",
    description:
      "Nexora is an EdTech platform we are building to help all users—students, employees, and continuous learners—upskill and get better, powered by our flagship product AEI (Adaptive Educational Intelligence).",
    highlights: [
      {
        title: "AEI — Adaptive Educational Intelligence",
        badge: "IN DEVELOPMENT",
        badgeClass: "text-[#7A121D] border-[#7A121D]/30 bg-[#7A121D]/10",
        detail:
          "Flagship product being built at Nexora—an adaptive learning and career intelligence system designed to help students, employees, and professionals continuously improve.",
      },
      {
        title: "Nexora Edu (Live Platform)",
        badge: "● LIVE",
        badgeClass: "text-[#15803D] border-[#15803D]/30 bg-[#DCFCE7]",
        detail:
          "Our live educational and career guidance platform helping users explore streams, courses, colleges, examinations, and structured growth pathways.",
      },
    ],
    linkUrl: "https://nexoraedu.co.in",
    linkLabel: "Visit nexoraedu.co.in",
  },
  {
    id: "aura-club",
    tag: "PROJECT 02 · THE AURA CLUB",
    category: "Clothing Brand · Apparel",
    role: "Founder · Brand Development",
    statusLabel: "CLOTHING BRAND · BUILDING",
    statusTone: "building",
    headline: "THE AURA CLUB — Clothing Brand We Are Building",
    description:
      "THE AURA CLUB is an emerging clothing brand we are building around minimal aesthetics, premium everyday wear, original embroidery, and personal expression.",
    highlights: [
      {
        title: "Core Direction",
        badge: "BUILDING",
        badgeClass: "text-[#9A5B13] border-[#9A5B13]/30 bg-amber-100",
        detail:
          "Minimal premium T-shirts, original embroidery work, and personalized embroidery concepts rooted in clean visual restraint.",
      },
      {
        title: "Future Expansion Vision",
        badge: "ROADMAP",
        badgeClass: "text-[#433B37] border-[#1A1414]/15 bg-[#ECE9E2]",
        detail:
          "Exploring future expansion into gymwear and activewear while documenting our entrepreneurial clothing brand journey.",
      },
    ],
    linkUrl: "https://www.instagram.com/amxn._sx9m4_?fqnt=ODNuamRxZXR3N3p0",
    linkLabel: "Follow Brand Journey",
  },
  {
    id: "hirecue",
    tag: "PROJECT 03 · HIRECUE",
    category: "AI Hiring & Interview Platform",
    role: "Creator · Product & AI Builder",
    statusLabel: "AI RESUME SCREENING & INTERVIEWS",
    statusTone: "live",
    headline: "HireCue — Intelligent AI Resume Screening & Interview Platform",
    description:
      "An intelligent AI resume screening and interview platform built to make hiring simple, fast, and structured for companies.",
    highlights: [
      {
        title: "Intelligent Resume Screening",
        badge: "AI SCREENING",
        badgeClass: "text-[#15803D] border-[#15803D]/30 bg-[#DCFCE7]",
        detail:
          "Automatically parses candidate resumes against role criteria so hiring teams spot strong fits without manual sifting.",
      },
      {
        title: "Structured AI Interviews",
        badge: "HIRING WORKFLOW",
        badgeClass: "text-[#7A121D] border-[#7A121D]/30 bg-[#7A121D]/10",
        detail:
          "Conducts streamlined screening interviews to help companies evaluate talent consistently and hire faster.",
      },
    ],
    linkUrl: "https://github.com/Aman-2712",
    linkLabel: "Explore GitHub Builds",
  },
];

export function ProjectsSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const currentVenture = VENTURE_SLIDES[activeSlide];

  return (
    <>
      {/* Band 1: Featured Ventures — Plain Rich Dark Red Gradient + Light Warm Grey Design */}
      <section
        id="projects"
        className="relative border-b border-white/10 bg-rich-crimson py-20 sm:py-28 text-[#F7F5F0]"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                04 · Featured Builds &amp; Ventures
              </p>
              <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-bold tracking-tight text-[#F7F5F0]">
                What I&apos;m{" "}
                <span className="text-[#ECE9E2] underline decoration-amber-300/60 underline-offset-8">
                  Building.
                </span>
              </h1>
            </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex w-fit max-w-full flex-wrap sm:flex-nowrap items-center gap-1 rounded-2xl sm:rounded-full border border-white/15 bg-[#3E080E]/85 p-1">
              {VENTURE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Select ${slide.id}`}
                  className={`whitespace-nowrap rounded-full px-2.5 sm:px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold transition cursor-pointer ${
                    idx === activeSlide
                      ? "bg-[#ECE9E2] text-[#5C0E16] shadow-xs"
                      : "text-[#E3DFD6]/85 hover:text-white"
                  }`}
                >
                  {slide.id === "nexora"
                    ? "Nexora"
                    : slide.id === "hirecue"
                      ? "HireCue"
                      : "THE AURA CLUB"}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) =>
                    prev === 0 ? VENTURE_SLIDES.length - 1 : prev - 1
                  )
                }
                aria-label="Previous venture"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1414]/15 bg-[#F7F5F0] text-[#1A1414] transition hover:border-[#7A121D] hover:text-[#7A121D] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % VENTURE_SLIDES.length)
                }
                aria-label="Next venture"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1A1414]/15 bg-[#F7F5F0] text-[#1A1414] transition hover:border-[#7A121D] hover:text-[#7A121D] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Venture Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentVenture.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24 }}
            className="mt-10 grid grid-cols-1 gap-8 rounded-2xl border border-[#1A1414]/10 bg-[#F7F5F0] p-6 sm:p-9 shadow-sm lg:grid-cols-12"
          >
          {/* Left Preview Frame */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-[#1A1414]/10 bg-[#ECE9E2] p-5">
            <div className="flex items-center justify-between border-b border-[#1A1414]/10 pb-3.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#7A121D]/40" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#1A1414]/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#1A1414]/20" />
              </div>
              <span className="font-mono text-[11px] font-medium text-[#5A504B]">
                {currentVenture.id === "nexora"
                  ? "nexoraedu.co.in"
                  : currentVenture.id === "hirecue"
                    ? "hirecue.ai"
                    : "the-aura-club"}
              </span>
              <span
                className={`font-mono text-[10px] font-semibold ${
                  currentVenture.statusTone === "live"
                    ? "text-[#15803D]"
                    : "text-[#9A5B13]"
                }`}
              >
                {currentVenture.statusTone === "live" ? "● LIVE" : "● BUILDING"}
              </span>
            </div>

            {currentVenture.id === "nexora" ? (
              <div className="my-6 space-y-4">
                <div className="rounded-xl border border-[#15803D]/25 bg-[#F7F5F0] p-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-bold text-[#1A1414]">
                      Nexora Edu — Guidance Platform
                    </span>
                    <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold bg-[#DCFCE7] text-[#15803D]">
                      LIVE
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px] text-[#433B37]">
                    <div className="rounded-lg border border-[#1A1414]/10 bg-[#ECE9E2] p-2.5">
                      Students &amp; Learners
                    </div>
                    <div className="rounded-lg border border-[#1A1414]/10 bg-[#ECE9E2] p-2.5">
                      Working Employees
                    </div>
                    <div className="rounded-lg border border-[#1A1414]/10 bg-[#ECE9E2] p-2.5">
                      Courses &amp; Streams
                    </div>
                    <div className="rounded-lg border border-[#1A1414]/10 bg-[#ECE9E2] p-2.5">
                      Growth Pathways
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-[#7A121D]/25 bg-[#F7F5F0] p-4 shadow-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-heading text-sm font-bold text-[#1A1414]">
                      <Sparkles className="h-3.5 w-3.5 text-[#7A121D]" />
                      AEI · Adaptive Educational Intelligence
                    </span>
                    <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold bg-[#7A121D]/10 text-[#7A121D]">
                      BUILDING
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#5A504B]">
                    Core adaptive intelligence engine within Nexora designed to
                    help students, employees, and professionals keep improving.
                  </p>
                </div>
              </div>
            ) : currentVenture.id === "hirecue" ? (
              <div className="my-6 space-y-4">
                <div className="rounded-xl border border-[#7A121D]/25 bg-[#F7F5F0] p-4 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-heading text-sm font-bold text-[#1A1414]">
                      HireCue — AI Hiring Engine
                    </span>
                    <span className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold bg-[#DCFCE7] text-[#15803D]">
                      PLATFORM
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px] text-[#433B37]">
                    <div className="rounded-lg border border-[#1A1414]/10 bg-[#ECE9E2] p-2.5">
                      AI Resume Screening
                    </div>
                    <div className="rounded-lg border border-[#1A1414]/10 bg-[#ECE9E2] p-2.5">
                      Candidate Fit Score
                    </div>
                    <div className="rounded-lg border border-[#1A1414]/10 bg-[#ECE9E2] p-2.5">
                      AI Interview Flow
                    </div>
                    <div className="rounded-lg border border-[#1A1414]/10 bg-[#ECE9E2] p-2.5">
                      Company Hiring Desk
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="my-6">
                <div className="rounded-xl border border-[#7A121D]/25 bg-[#1D0B0E] p-6 text-center text-[#F7F5F0]">
                  <p className="font-mono text-[10px] tracking-[0.28em] text-amber-300">
                    MINIMAL APPAREL CONCEPT
                  </p>
                  <p className="mt-3 font-heading text-3xl font-bold tracking-wide text-[#F7F5F0]">
                    THE AURA CLUB
                  </p>
                  <p className="mt-2 text-xs text-[#E3DFD6]/80">
                    Original &amp; Personalized Embroidery · Everyday Essentials
                  </p>
                  <div className="mt-5 grid grid-cols-3 gap-2 font-mono text-[10px] text-[#F7F5F0]">
                    <div className="rounded-lg border border-white/15 bg-white/5 p-2.5">
                      Minimal Tees
                    </div>
                    <div className="rounded-lg border border-white/15 bg-white/5 p-2.5">
                      Custom Stitch
                    </div>
                    <div className="rounded-lg border border-white/15 bg-white/5 p-2.5">
                      Activewear
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-[#1A1414]/10 pt-3 font-mono text-[11px] text-[#5A504B]">
              <span>Role: {currentVenture.role}</span>
              <span>{currentVenture.category}</span>
            </div>
          </div>

          {/* Right Details */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#7A121D]">
                {currentVenture.tag}
              </p>
              <h3 className="mt-2 font-heading text-2xl sm:text-3xl font-bold text-[#1A1414]">
                {currentVenture.headline}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#433B37]">
                {currentVenture.description}
              </p>

              <div className="mt-6 space-y-4">
                {currentVenture.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="rounded-xl border border-[#1A1414]/10 bg-[#ECE9E2]/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-heading text-sm font-bold text-[#1A1414]">
                        {h.title}
                      </h4>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${h.badgeClass}`}
                      >
                        {h.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#5A504B]">
                      {h.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1A1414]/10 pt-5">
              <span className="font-mono text-[11px] font-medium text-[#5A504B]">
                {currentVenture.statusLabel}
              </span>
              <a
                href={currentVenture.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#7A121D] px-5 py-2.5 text-xs font-semibold text-[#F7F5F0] transition hover:bg-[#580B13]"
              >
                {currentVenture.linkLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
          </motion.div>
        </AnimatePresence>
        </div>
      </section>

      {/* PROJECT 03 — ANIMATED RADIAL GITHUB PROJECTS HUB */}
      <section className="border-b border-[#1A1414]/10 bg-[#ECE9E2] py-20 sm:py-28 bg-warm-grid">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="mb-10 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7A121D]">
              Project 03 · GitHub Builds (@Aman-2712)
            </p>
            <h3 className="mt-2 font-heading text-3xl sm:text-4xl font-bold text-[#1A1414]">
              Builder &amp; Engineering{" "}
              <span className="text-[#7A121D]">Projects Built</span>.
            </h3>
            <p className="mt-2 text-sm text-[#5A504B]">
              Real repositories built and maintained on{" "}
              <code className="rounded bg-[#F7F5F0] px-1.5 py-0.5 text-[#7A121D]">
                github.com/Aman-2712
              </code>{" "}
              connected in an interactive node hub matching the Chapters view.
            </p>
          </div>

          <ProjectsHub />
        </div>
      </section>
    </>
  );
}
