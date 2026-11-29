"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, FolderGit2, Layers } from "lucide-react";
import {
  TECHNICAL_PROJECT_SLOTS,
  TechnicalProjectSlot,
} from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";

const CATEGORIES: Array<"All" | TechnicalProjectSlot["category"]> = [
  "All",
  "AI & Agents",
  "Software & Hardware",
  "AI Apps",
];

interface RadialSlotMeta {
  lineEnd: { x: number; y: number };
  desktopPosClass: string;
  initialOffset: { x: number; y: number };
}

// Generously spaced 1152px x 760px radial canvas with clean horizontal & vertical gutters
const RADIAL_LAYOUTS: RadialSlotMeta[] = [
  {
    lineEnd: { x: 145, y: 120 },
    desktopPosClass: "left-0 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 280, y: 230 },
  },
  {
    lineEnd: { x: 500, y: 115 },
    desktopPosClass: "left-1/2 -translate-x-1/2 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 0, y: 245 },
  },
  {
    lineEnd: { x: 855, y: 120 },
    desktopPosClass: "right-0 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: -280, y: 230 },
  },
  {
    lineEnd: { x: 855, y: 630 },
    desktopPosClass: "right-0 bottom-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: -280, y: -230 },
  },
  {
    lineEnd: { x: 145, y: 630 },
    desktopPosClass: "left-0 bottom-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 280, y: -230 },
  },
];

const GITHUB_PROFILE_SLOT: RadialSlotMeta = {
  lineEnd: { x: 500, y: 635 },
  desktopPosClass:
    "left-1/2 -translate-x-1/2 bottom-0 w-[265px] xl:w-[285px]",
  initialOffset: { x: 0, y: -245 },
};

export function ProjectsHub() {
  const [open, setOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | TechnicalProjectSlot["category"]
  >("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const matchesFilter = (proj: TechnicalProjectSlot) =>
    selectedCategory === "All" || proj.category === selectedCategory;

  const visibleProjects = TECHNICAL_PROJECT_SLOTS.filter(matchesFilter);

  const renderProjectCard = (
    proj: TechnicalProjectSlot,
    highlighted: boolean,
    dimmed: boolean
  ) => (
    <article
      className={`flex h-full flex-col justify-between rounded-2xl border p-4 sm:p-5 transition-all duration-300 ${
        highlighted
          ? "border-[#7A121D] bg-[#F7F5F0] -translate-y-1 shadow-[0_18px_40px_rgba(122,18,29,0.16)]"
          : dimmed
            ? "border-[#1A1414]/10 bg-[#F7F5F0]/55 opacity-45"
            : "border-[#1A1414]/15 bg-[#F7F5F0] shadow-sm hover:border-[#7A121D]"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#7A121D]">
            <FolderGit2 className="h-3.5 w-3.5" />
            {proj.category}
          </span>
          <span className="rounded-full border border-[#15803D]/25 bg-[#DCFCE7] px-2 py-0.5 font-mono text-[9px] font-semibold text-[#15803D]">
            ● GITHUB
          </span>
        </div>

        <h4 className="mt-2.5 font-heading text-base sm:text-lg font-bold text-[#1A1414]">
          {proj.title}
        </h4>
        <p className="mt-1.5 text-xs leading-relaxed text-[#5A504B] line-clamp-2">
          {proj.shortDescription}
        </p>

        <div className="mt-3 flex flex-wrap gap-1">
          {proj.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-[#1A1414]/10 bg-[#ECE9E2] px-2 py-0.5 font-mono text-[9px] text-[#433B37]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-[#1A1414]/10 pt-2.5 font-mono text-[11px]">
        <a
          href={proj.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-[#1A1414] hover:text-[#7A121D] touch-manipulation"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          GitHub ↗
        </a>
        {proj.liveDemoUrl && (
          <a
            href={proj.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#15803D] hover:underline touch-manipulation"
          >
            <Layers className="h-3.5 w-3.5" />
            Live App
          </a>
        )}
      </div>
    </article>
  );

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setSelectedCategory(cat);
                if (!open) setOpen(true);
              }}
              className={`rounded-full border px-3.5 py-2 font-mono text-xs font-medium transition cursor-pointer touch-manipulation ${
                selectedCategory === cat
                  ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0]"
                  : "border-[#1A1414]/12 bg-[#F7F5F0] text-[#5A504B] hover:text-[#1A1414]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <a
          href="https://github.com/Aman-2712"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-fit items-center gap-2 rounded-full border border-[#1A1414]/15 bg-[#F7F5F0] px-4 py-2 font-mono text-xs font-medium text-[#1A1414] transition hover:border-[#7A121D] hover:text-[#7A121D]"
        >
          <GitHubIcon className="h-4 w-4" />
          github.com/Aman-2712
          <ExternalLink className="h-3 w-3 text-[#5A504B]" />
        </a>
      </div>

      {/* DESKTOP RADIAL GITHUB BUILDS HUB (lg+) */}
      <div className="relative mx-auto hidden lg:block h-[760px] w-full max-w-6xl">
        <svg
          viewBox="0 0 1000 760"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {TECHNICAL_PROJECT_SLOTS.map((proj, idx) => {
            const slot = RADIAL_LAYOUTS[idx];
            if (!slot) return null;
            const match = matchesFilter(proj);
            const activeSpoke =
              hoveredId === proj.id || (selectedCategory !== "All" && match);
            const pathD = `M 500 380 L ${slot.lineEnd.x} ${slot.lineEnd.y}`;
            return (
              <g key={`proj-spoke-${proj.id}`}>
                {open && (
                  <path
                    d={pathD}
                    stroke="rgba(26,20,20,0.12)"
                    strokeWidth="2"
                    strokeDasharray="4 6"
                  />
                )}
                {open && (
                  <motion.path
                    d={pathD}
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: 1,
                      opacity: !match ? 0.16 : activeSpoke ? 1 : 0.72,
                    }}
                    transition={{
                      pathLength: {
                        duration: 0.55,
                        delay: idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: { duration: 0.2 },
                    }}
                    stroke={activeSpoke ? "#7A121D" : "#5C0E16"}
                    strokeWidth={activeSpoke ? 3.2 : 2.2}
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}

          {open && (
            <motion.path
              d={`M 500 380 L ${GITHUB_PROFILE_SLOT.lineEnd.x} ${GITHUB_PROFILE_SLOT.lineEnd.y}`}
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: 1,
                opacity: hoveredId === "github-all" ? 1 : 0.72,
              }}
              transition={{ duration: 0.55, delay: 0.3 }}
              stroke={hoveredId === "github-all" ? "#7A121D" : "#5C0E16"}
              strokeWidth={hoveredId === "github-all" ? 3.2 : 2.2}
              strokeLinecap="round"
            />
          )}
        </svg>

        {/* Centered Master GITHUB BUILDS Node */}
        <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <motion.button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className={`relative flex h-32 w-56 xl:w-60 flex-col items-center justify-center rounded-2xl border-2 px-4 text-center transition-all duration-300 cursor-pointer touch-manipulation ${
              open
                ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0] shadow-[0_22px_55px_rgba(122,18,29,0.34)]"
                : "border-[#7A121D] bg-[#F7F5F0] text-[#1A1414] shadow-[0_18px_45px_rgba(26,20,20,0.12)] hover:bg-[#7A121D] hover:text-[#F7F5F0]"
            }`}
          >
            {!open && !prefersReduced && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-3xl border border-[#7A121D]/35 animate-ping opacity-40"
              />
            )}
            <span
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                open
                  ? "bg-[#ECE9E2] text-[#5C0E16]"
                  : "bg-[#7A121D]/12 text-[#7A121D]"
              }`}
            >
              <GitHubIcon className="h-5 w-5" />
            </span>
            <span className="mt-2 font-heading text-base font-bold tracking-[0.12em] uppercase">
              GitHub Builds
            </span>
            <span
              className={`mt-1 whitespace-nowrap font-mono text-[9.5px] xl:text-[10px] uppercase tracking-wider ${
                open ? "text-amber-200" : "text-[#7A121D]"
              }`}
            >
              {open ? "5 Repos · Click to Fold" : "Click to Expand (5)"}
            </span>
          </motion.button>
        </div>

        {/* 5 Real GitHub Repository Satellites + 6th Profile Card */}
        <AnimatePresence>
          {open &&
            TECHNICAL_PROJECT_SLOTS.map((proj, idx) => {
              const slot = RADIAL_LAYOUTS[idx];
              if (!slot) return null;
              const match = matchesFilter(proj);
              const highlighted =
                hoveredId === proj.id || (selectedCategory !== "All" && match);
              return (
                <motion.div
                  key={proj.id}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : {
                          opacity: 0,
                          scale: 0.45,
                          x: slot.initialOffset.x,
                          y: slot.initialOffset.y,
                        }
                  }
                  animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.5,
                          x: slot.initialOffset.x,
                          y: slot.initialOffset.y,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 22,
                    delay: idx * 0.055,
                  }}
                  onMouseEnter={() => setHoveredId(proj.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`absolute z-10 ${slot.desktopPosClass}`}
                >
                  {renderProjectCard(proj, highlighted, !match)}
                </motion.div>
              );
            })}

          {open && (
            <motion.div
              key="github-profile-card"
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : {
                      opacity: 0,
                      scale: 0.45,
                      x: GITHUB_PROFILE_SLOT.initialOffset.x,
                      y: GITHUB_PROFILE_SLOT.initialOffset.y,
                    }
              }
              animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 22,
                delay: 0.28,
              }}
              onMouseEnter={() => setHoveredId("github-all")}
              onMouseLeave={() => setHoveredId(null)}
              className={`absolute z-10 ${GITHUB_PROFILE_SLOT.desktopPosClass}`}
            >
              <a
                href="https://github.com/Aman-2712"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col justify-between rounded-2xl border border-[#7A121D]/25 bg-rich-crimson p-5 text-[#F7F5F0] shadow-md transition hover:-translate-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-200">
                    Open Source Profile
                  </span>
                  <ExternalLink className="h-4 w-4 text-amber-200" />
                </div>
                <p className="mt-3 font-heading text-lg font-bold">
                  github.com/Aman-2712
                </p>
                <p className="mt-1 text-xs text-[#E3DFD6]/85">
                  Browse all source code, commits, and ongoing experiments
                  directly on GitHub.
                </p>
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* MOBILE / TABLET TREE VIEW (< lg) */}
      <div className="lg:hidden flex flex-col items-center">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className={`flex w-full max-w-xs flex-col items-center justify-center rounded-2xl border-2 px-6 py-5 text-center shadow-md transition-all cursor-pointer touch-manipulation ${
            open
              ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0]"
              : "border-[#7A121D] bg-[#F7F5F0] text-[#1A1414]"
          }`}
        >
          <GitHubIcon className="h-5 w-5" />
          <span className="mt-2 font-heading text-lg font-bold tracking-[0.12em] uppercase">
            GitHub Builds
          </span>
          <span
            className={`mt-1 font-mono text-[10px] uppercase tracking-widest ${
              open ? "text-amber-200" : "text-[#7A121D]"
            }`}
          >
            {open
              ? `${visibleProjects.length} Shown · Tap to Close`
              : `Tap to Expand (${TECHNICAL_PROJECT_SLOTS.length})`}
          </span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3 }}
              className="relative mt-6 w-full max-w-xl space-y-3.5 pl-6 border-l-2 border-[#7A121D]/40"
            >
              {visibleProjects.map((proj, idx) => (
                <motion.div
                  key={`mob-proj-${proj.id}`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 top-1/2 h-[2px] w-5 bg-[#7A121D]/60"
                  />
                  {renderProjectCard(proj, false, false)}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
