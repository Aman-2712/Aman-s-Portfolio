"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, FolderGit2, Layers } from "lucide-react";
import {
  TECHNICAL_PROJECT_SLOTS,
  TechnicalProjectSlot,
} from "@/data/portfolio";
import { GitHubIcon } from "./BrandIcons";
import { useMios } from "./SiteLayout";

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
  orbitRing: 1 | 2;
  orbitAngleDeg: number;
}

const ORBIT_STAGE_W = 920;
const ORBIT_STAGE_H = 740;
const ORBIT_CX = 460;
const ORBIT_CY = 370;
const ORBIT_RINGS = {
  core: 96,
  inner: 212,
  outer: 330,
  perimeter: 362,
} as const;

// 5 Technical Repos + 1 Open-Source Profile mapped to both Light Radial Spokes & Dark Concentric Orbital Rings
const RADIAL_LAYOUTS: RadialSlotMeta[] = [
  {
    lineEnd: { x: 145, y: 120 },
    desktopPosClass: "left-0 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 280, y: 230 },
    orbitRing: 2,
    orbitAngleDeg: -146,
  },
  {
    lineEnd: { x: 500, y: 115 },
    desktopPosClass: "left-1/2 -translate-x-1/2 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 0, y: 245 },
    orbitRing: 1,
    orbitAngleDeg: -90,
  },
  {
    lineEnd: { x: 855, y: 120 },
    desktopPosClass: "right-0 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: -280, y: 230 },
    orbitRing: 2,
    orbitAngleDeg: -34,
  },
  {
    lineEnd: { x: 855, y: 630 },
    desktopPosClass: "right-0 bottom-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: -280, y: -230 },
    orbitRing: 2,
    orbitAngleDeg: 34,
  },
  {
    lineEnd: { x: 145, y: 630 },
    desktopPosClass: "left-0 bottom-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 280, y: -230 },
    orbitRing: 2,
    orbitAngleDeg: 146,
  },
];

const GITHUB_PROFILE_SLOT: RadialSlotMeta = {
  lineEnd: { x: 500, y: 635 },
  desktopPosClass:
    "left-1/2 -translate-x-1/2 bottom-0 w-[265px] xl:w-[285px]",
  initialOffset: { x: 0, y: -245 },
  orbitRing: 1,
  orbitAngleDeg: 90,
};

function getOrbitPoint(ring: 1 | 2, angleDeg: number) {
  const r = ring === 1 ? ORBIT_RINGS.inner : ORBIT_RINGS.outer;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: ORBIT_CX + r * Math.cos(rad),
    y: ORBIT_CY + r * Math.sin(rad),
  };
}

export function ProjectsHub() {
  const { theme } = useMios();
  const [open, setOpen] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | TechnicalProjectSlot["category"]
  >("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();
  const isDark = theme === "dark";

  const matchesFilter = (proj: TechnicalProjectSlot) =>
    selectedCategory === "All" || proj.category === selectedCategory;

  const visibleProjects = TECHNICAL_PROJECT_SLOTS.filter(matchesFilter);

  const renderProjectCard = (
    proj: TechnicalProjectSlot,
    highlighted: boolean,
    dimmed: boolean,
    compact = false
  ) => (
    <article
      className={`flex h-full flex-col justify-between rounded-2xl border backdrop-blur-md transition-all duration-300 ${
        compact ? "p-3.5" : "p-4 sm:p-5"
      } ${
        isDark
          ? highlighted
            ? "border-[#F4F7FB] bg-[#0B0D12]/95 -translate-y-0.5 shadow-[0_0_32px_rgba(244,247,251,0.18)]"
            : dimmed
              ? "border-white/10 bg-[#050608]/60 opacity-40"
              : "border-white/14 bg-[#07080B]/92 shadow-[0_12px_32px_rgba(0,0,0,0.85)] hover:border-[#F4F7FB]/55"
          : highlighted
            ? "border-crimson-bright bg-surface -translate-y-1 shadow-[0_18px_40px_rgba(155,28,44,0.24)]"
            : dimmed
              ? "border-edge bg-surface/55 opacity-45"
              : "border-edge bg-surface shadow-sm hover:border-crimson-bright"
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold ${
              isDark ? "text-[#C4CEDB]" : "text-crimson-bright"
            }`}
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            {proj.category}
          </span>
          <span className="badge-live rounded-full border px-2 py-0.5 font-mono text-[8.5px] font-semibold">
            ● GITHUB
          </span>
        </div>

        <h4
          className={`font-heading font-bold text-ink ${
            compact ? "mt-2 text-sm sm:text-base" : "mt-2.5 text-base sm:text-lg"
          }`}
        >
          {proj.title}
        </h4>
        <p
          className={`mt-1 leading-relaxed text-muted ${
            compact ? "text-[11px] line-clamp-2" : "text-xs line-clamp-2"
          }`}
        >
          {proj.shortDescription}
        </p>

        <div className="mt-2.5 flex flex-wrap gap-1">
          {proj.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-edge bg-surface-raised px-2 py-0.5 font-mono text-[9px] text-stone"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 border-t border-edge pt-2 font-mono text-[11px]">
        <a
          href={proj.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-ink hover:text-crimson-bright touch-manipulation"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          GitHub ↗
        </a>
        {proj.liveDemoUrl && (
          <a
            href={proj.liveDemoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-[#4ADE80] hover:underline touch-manipulation"
          >
            <Layers className="h-3.5 w-3.5" />
            Live App
          </a>
        )}
      </div>
    </article>
  );

  const hoveredProjIdx = TECHNICAL_PROJECT_SLOTS.findIndex(
    (p) => p.id === hoveredId
  );
  const activeRing =
    hoveredId === "github-all"
      ? 1
      : hoveredProjIdx >= 0
        ? RADIAL_LAYOUTS[hoveredProjIdx]?.orbitRing ?? null
        : null;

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
                  ? isDark
                    ? "border-[#F4F7FB] bg-[#F4F7FB] text-black"
                    : "border-crimson bg-crimson text-brand-ink"
                  : "border-edge bg-surface text-muted hover:text-ink"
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
          className="inline-flex w-fit items-center gap-2 rounded-full border border-edge bg-surface px-4 py-2 font-mono text-xs font-medium text-ink transition hover:border-crimson-bright hover:text-crimson-bright"
        >
          <GitHubIcon className="h-4 w-4" />
          github.com/Aman-2712
          <ExternalLink className="h-3 w-3 text-muted" />
        </a>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* DARK THEME: CONCENTRIC ORBITAL RINGS GITHUB BUILDS                 */}
      {/* ------------------------------------------------------------------ */}
      {isDark ? (
        <div data-orbital-layout="projects">
          {/* DESKTOP CONCENTRIC ORBITAL STAGE (lg+) */}
          <div className="relative mx-auto hidden lg:block w-full max-w-[920px] aspect-[920/740]">
            <svg
              viewBox={`0 0 ${ORBIT_STAGE_W} ${ORBIT_STAGE_H}`}
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
              aria-hidden="true"
            >
              {/* Outer Perimeter Telemetry Ring */}
              <circle
                cx={ORBIT_CX}
                cy={ORBIT_CY}
                r={ORBIT_RINGS.perimeter}
                stroke="rgba(244, 247, 251, 0.08)"
                strokeWidth="1"
                strokeDasharray="3 10"
              />

              {/* Orbit Ring 02 (4 Corner Repo Satellites) */}
              <motion.circle
                cx={ORBIT_CX}
                cy={ORBIT_CY}
                r={ORBIT_RINGS.outer}
                animate={{
                  stroke:
                    activeRing === 2
                      ? "rgba(244, 247, 251, 0.58)"
                      : open
                        ? "rgba(244, 247, 251, 0.22)"
                        : "rgba(244, 247, 251, 0.14)",
                  strokeWidth: activeRing === 2 ? 2 : 1.25,
                }}
                transition={{ duration: 0.25 }}
                strokeDasharray="6 6"
              />

              {/* Orbit Ring 01 (Featured Core Anchor + Profile Pole) */}
              <motion.circle
                cx={ORBIT_CX}
                cy={ORBIT_CY}
                r={ORBIT_RINGS.inner}
                animate={{
                  stroke:
                    activeRing === 1
                      ? "rgba(244, 247, 251, 0.68)"
                      : open
                        ? "rgba(244, 247, 251, 0.28)"
                        : "rgba(244, 247, 251, 0.18)",
                  strokeWidth: activeRing === 1 ? 2 : 1.25,
                }}
                transition={{ duration: 0.25 }}
              />

              {/* Rotating Inner Core Collar */}
              <motion.circle
                cx={ORBIT_CX}
                cy={ORBIT_CY}
                r={ORBIT_RINGS.core}
                stroke="rgba(244, 247, 251, 0.3)"
                strokeWidth="1"
                strokeDasharray="4 6"
                animate={prefersReduced ? undefined : { rotate: -360 }}
                transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                style={{ transformOrigin: `${ORBIT_CX}px ${ORBIT_CY}px` }}
              />

              {/* Orbital Beams & Polar Anchors for 5 Technical Builds */}
              {TECHNICAL_PROJECT_SLOTS.map((proj, idx) => {
                const slot = RADIAL_LAYOUTS[idx];
                if (!slot) return null;
                const pt = getOrbitPoint(slot.orbitRing, slot.orbitAngleDeg);
                const match = matchesFilter(proj);
                const highlighted =
                  hoveredId === proj.id || (selectedCategory !== "All" && match);

                if (!open) {
                  return (
                    <circle
                      key={`proj-idle-${proj.id}`}
                      cx={pt.x}
                      cy={pt.y}
                      r={4}
                      fill="#000000"
                      stroke="rgba(244, 247, 251, 0.55)"
                      strokeWidth="1.5"
                    />
                  );
                }

                return (
                  <g key={`proj-orbit-${proj.id}`}>
                    <motion.line
                      x1={ORBIT_CX}
                      y1={ORBIT_CY}
                      x2={pt.x}
                      y2={pt.y}
                      initial={
                        prefersReduced ? false : { pathLength: 0, opacity: 0 }
                      }
                      animate={{
                        pathLength: 1,
                        opacity: !match ? 0.12 : highlighted ? 0.95 : 0.34,
                      }}
                      transition={{
                        pathLength: {
                          duration: 0.48,
                          delay: idx * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        },
                        opacity: { duration: 0.2 },
                      }}
                      stroke="#F4F7FB"
                      strokeWidth={highlighted ? 2.2 : 1.1}
                      strokeLinecap="round"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={highlighted ? 6 : 4}
                      fill={highlighted ? "#F4F7FB" : "#000000"}
                      stroke="#F4F7FB"
                      strokeWidth="1.6"
                      opacity={match ? 1 : 0.25}
                    />
                  </g>
                );
              })}

              {/* Open Source Profile Anchor at Orbit Ring 01 South Pole */}
              {(() => {
                const profPt = getOrbitPoint(
                  GITHUB_PROFILE_SLOT.orbitRing,
                  GITHUB_PROFILE_SLOT.orbitAngleDeg
                );
                if (!open) {
                  return (
                    <circle
                      cx={profPt.x}
                      cy={profPt.y}
                      r={4}
                      fill="#000000"
                      stroke="rgba(244, 247, 251, 0.55)"
                      strokeWidth="1.5"
                    />
                  );
                }
                return (
                  <g>
                    <motion.line
                      x1={ORBIT_CX}
                      y1={ORBIT_CY}
                      x2={profPt.x}
                      y2={profPt.y}
                      initial={
                        prefersReduced ? false : { pathLength: 0, opacity: 0 }
                      }
                      animate={{
                        pathLength: 1,
                        opacity: hoveredId === "github-all" ? 0.95 : 0.34,
                      }}
                      transition={{ duration: 0.48, delay: 0.24 }}
                      stroke="#F4F7FB"
                      strokeWidth={hoveredId === "github-all" ? 2.2 : 1.1}
                      strokeLinecap="round"
                    />
                    <circle
                      cx={profPt.x}
                      cy={profPt.y}
                      r={hoveredId === "github-all" ? 6 : 4}
                      fill={hoveredId === "github-all" ? "#F4F7FB" : "#000000"}
                      stroke="#F4F7FB"
                      strokeWidth="1.6"
                    />
                  </g>
                );
              })()}
            </svg>

            {/* Circular Centered GITHUB BUILDS Orbital Core */}
            <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
              <motion.button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                className={`relative flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 p-3 text-center transition-all duration-300 cursor-pointer touch-manipulation ${
                  open
                    ? "border-[#F4F7FB] bg-[#F4F7FB] text-black shadow-[0_0_52px_rgba(244,247,251,0.34)]"
                    : "border-[#F4F7FB]/35 bg-[#050608] text-[#F4F7FB] shadow-[0_0_40px_rgba(244,247,251,0.14)] hover:border-[#F4F7FB] hover:bg-[#0B0D12]"
                }`}
              >
                {!open && !prefersReduced && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2.5 rounded-full border border-[#F4F7FB]/35 animate-ping opacity-35"
                  />
                )}
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
                    open
                      ? "bg-black text-[#F4F7FB]"
                      : "bg-white/10 text-[#F4F7FB]"
                  }`}
                >
                  <GitHubIcon className="h-4 w-4" />
                </span>
                <span className="mt-2 font-heading text-xs font-bold tracking-[0.14em] uppercase">
                  GitHub Builds
                </span>
                <span
                  className={`mt-0.5 font-mono text-[9px] uppercase tracking-wider ${
                    open ? "text-black/75" : "text-[#C4CEDB]"
                  }`}
                >
                  {open ? "Fold Orbits" : "Orbit (5)"}
                </span>
              </motion.button>
            </div>

            {/* 5 Repo Satellites + 1 Profile Card anchored on Orbit Rings 01 & 02 */}
            <AnimatePresence>
              {open &&
                TECHNICAL_PROJECT_SLOTS.map((proj, idx) => {
                  const slot = RADIAL_LAYOUTS[idx];
                  if (!slot) return null;
                  const pt = getOrbitPoint(slot.orbitRing, slot.orbitAngleDeg);
                  const leftPct = (pt.x / ORBIT_STAGE_W) * 100;
                  const topPct = (pt.y / ORBIT_STAGE_H) * 100;
                  const offsetX = ORBIT_CX - pt.x;
                  const offsetY = ORBIT_CY - pt.y;
                  const match = matchesFilter(proj);
                  const highlighted =
                    hoveredId === proj.id ||
                    (selectedCategory !== "All" && match);

                  return (
                    <div
                      key={proj.id}
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      className="absolute z-10 -translate-x-1/2 -translate-y-1/2 w-[222px] xl:w-[234px]"
                    >
                      <motion.div
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : {
                                opacity: 0,
                                scale: 0.42,
                                x: offsetX,
                                y: offsetY,
                              }
                        }
                        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                scale: 0.45,
                                x: offsetX,
                                y: offsetY,
                              }
                        }
                        transition={{
                          type: "spring",
                          stiffness: 235,
                          damping: 22,
                          delay: idx * 0.05,
                        }}
                        onMouseEnter={() => setHoveredId(proj.id)}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        {renderProjectCard(proj, highlighted, !match, true)}
                      </motion.div>
                    </div>
                  );
                })}

              {open &&
                (() => {
                  const profPt = getOrbitPoint(
                    GITHUB_PROFILE_SLOT.orbitRing,
                    GITHUB_PROFILE_SLOT.orbitAngleDeg
                  );
                  const leftPct = (profPt.x / ORBIT_STAGE_W) * 100;
                  const topPct = (profPt.y / ORBIT_STAGE_H) * 100;
                  const offsetX = ORBIT_CX - profPt.x;
                  const offsetY = ORBIT_CY - profPt.y;

                  return (
                    <div
                      key="github-profile-card"
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      className="absolute z-10 -translate-x-1/2 -translate-y-1/2 w-[222px] xl:w-[234px]"
                    >
                      <motion.div
                        initial={
                          prefersReduced
                            ? { opacity: 1 }
                            : {
                                opacity: 0,
                                scale: 0.42,
                                x: offsetX,
                                y: offsetY,
                              }
                        }
                        animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                scale: 0.45,
                                x: offsetX,
                                y: offsetY,
                              }
                        }
                        transition={{
                          type: "spring",
                          stiffness: 235,
                          damping: 22,
                          delay: 0.25,
                        }}
                        onMouseEnter={() => setHoveredId("github-all")}
                        onMouseLeave={() => setHoveredId(null)}
                      >
                        <a
                          href="https://github.com/Aman-2712"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`flex flex-col justify-between rounded-2xl border p-4 backdrop-blur-md transition-all duration-300 ${
                            hoveredId === "github-all"
                              ? "border-[#F4F7FB] bg-[#0B0D12] -translate-y-0.5 shadow-[0_0_32px_rgba(244,247,251,0.18)]"
                              : "border-white/18 bg-[#07080B]/95 shadow-[0_12px_32px_rgba(0,0,0,0.85)] hover:border-[#F4F7FB]/60"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-[9.5px] font-semibold uppercase tracking-widest text-[#C4CEDB]">
                              Open Source Profile
                            </span>
                            <ExternalLink className="h-3.5 w-3.5 text-[#F4F7FB]" />
                          </div>
                          <p className="mt-2 font-heading text-sm sm:text-base font-bold text-[#F4F7FB]">
                            github.com/Aman-2712
                          </p>
                          <p className="mt-1 text-[11px] text-[#94A3B8]">
                            Browse all source code, commits, and active builds
                            directly on GitHub.
                          </p>
                        </a>
                      </motion.div>
                    </div>
                  );
                })()}
            </AnimatePresence>
          </div>

          {/* MOBILE / TABLET CONCENTRIC ORBITAL VIEW (< lg) */}
          <div className="lg:hidden flex flex-col items-center">
            <div className="relative flex h-56 w-full max-w-[300px] items-center justify-center">
              <svg
                viewBox="0 0 260 220"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="130"
                  cy="110"
                  r="102"
                  stroke="rgba(244,247,251,0.16)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
                <circle
                  cx="130"
                  cy="110"
                  r="78"
                  stroke="rgba(244,247,251,0.28)"
                  strokeWidth="1.25"
                />
                {visibleProjects.map((p, i) => {
                  const a = ((i * (360 / Math.max(1, visibleProjects.length)) - 90) * Math.PI) / 180;
                  const r = i === 0 ? 78 : 102;
                  return (
                    <circle
                      key={`mob-pdot-${p.id}`}
                      cx={130 + r * Math.cos(a)}
                      cy={110 + r * Math.sin(a)}
                      r="3.5"
                      fill={open ? "#F4F7FB" : "#000000"}
                      stroke="#F4F7FB"
                      strokeWidth="1.2"
                    />
                  );
                })}
              </svg>

              <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                className={`relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 p-3 text-center transition-all cursor-pointer touch-manipulation ${
                  open
                    ? "border-[#F4F7FB] bg-[#F4F7FB] text-black shadow-[0_0_32px_rgba(244,247,251,0.3)]"
                    : "border-[#F4F7FB]/40 bg-[#050608] text-[#F4F7FB] shadow-[0_0_24px_rgba(244,247,251,0.12)]"
                }`}
              >
                <GitHubIcon className="h-4 w-4" />
                <span className="mt-1.5 font-heading text-[11px] font-bold tracking-[0.12em] uppercase leading-tight">
                  GitHub Builds
                </span>
                <span
                  className={`mt-0.5 font-mono text-[8.5px] uppercase tracking-wider ${
                    open ? "text-black/75" : "text-[#C4CEDB]"
                  }`}
                >
                  {open
                    ? `${visibleProjects.length} Active`
                    : `Orbit (${TECHNICAL_PROJECT_SLOTS.length})`}
                </span>
              </button>
            </div>

            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.28 }}
                  className="mt-4 w-full max-w-xl space-y-3 pl-4 border-l border-dashed border-white/20"
                >
                  {visibleProjects.map((proj, idx) => (
                    <motion.div
                      key={`mob-dark-proj-${proj.id}`}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      {renderProjectCard(proj, false, false, true)}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        /* ------------------------------------------------------------------ */
        /* LIGHT THEME: ORIGINAL RADIAL GITHUB BUILDS HUB                      */
        /* ------------------------------------------------------------------ */
        <>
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
                        stroke="var(--border-edge-strong)"
                        strokeWidth="2"
                        strokeDasharray="4 6"
                      />
                    )}
                    {open && (
                      <motion.path
                        d={pathD}
                        initial={
                          prefersReduced ? false : { pathLength: 0, opacity: 0 }
                        }
                        animate={{
                          pathLength: 1,
                          opacity: !match ? 0.16 : activeSpoke ? 1 : 0.78,
                        }}
                        transition={{
                          pathLength: {
                            duration: 0.55,
                            delay: idx * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          opacity: { duration: 0.2 },
                        }}
                        stroke={
                          activeSpoke
                            ? "var(--brand-crimson-bright)"
                            : "var(--brand-crimson)"
                        }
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
                  initial={
                    prefersReduced ? false : { pathLength: 0, opacity: 0 }
                  }
                  animate={{
                    pathLength: 1,
                    opacity: hoveredId === "github-all" ? 1 : 0.78,
                  }}
                  transition={{ duration: 0.55, delay: 0.3 }}
                  stroke={
                    hoveredId === "github-all"
                      ? "var(--brand-crimson-bright)"
                      : "var(--brand-crimson)"
                  }
                  strokeWidth={hoveredId === "github-all" ? 3.2 : 2.2}
                  strokeLinecap="round"
                />
              )}
            </svg>

            <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
              <motion.button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex h-32 w-56 xl:w-60 flex-col items-center justify-center rounded-2xl border-2 px-4 text-center transition-all duration-300 cursor-pointer touch-manipulation ${
                  open
                    ? "border-crimson bg-crimson text-brand-ink shadow-[0_22px_55px_rgba(244,247,251,0.22)]"
                    : "border-edge-strong bg-surface text-ink shadow-[0_18px_45px_rgba(0,0,0,0.48)] hover:bg-crimson hover:text-brand-ink hover:border-crimson"
                }`}
              >
                {!open && !prefersReduced && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-3xl border border-crimson-bright/35 animate-ping opacity-40"
                  />
                )}
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${
                    open
                      ? "bg-brand-ink text-crimson"
                      : "bg-crimson/15 text-crimson-bright"
                  }`}
                >
                  <GitHubIcon className="h-5 w-5" />
                </span>
                <span className="mt-2 font-heading text-base font-bold tracking-[0.12em] uppercase">
                  GitHub Builds
                </span>
                <span
                  className={`mt-1 whitespace-nowrap font-mono text-[9.5px] xl:text-[10px] uppercase tracking-wider ${
                    open ? "text-brand-ink/80" : "text-crimson-bright"
                  }`}
                >
                  {open ? "5 Repos · Click to Fold" : "Click to Expand (5)"}
                </span>
              </motion.button>
            </div>

            <AnimatePresence>
              {open &&
                TECHNICAL_PROJECT_SLOTS.map((proj, idx) => {
                  const slot = RADIAL_LAYOUTS[idx];
                  if (!slot) return null;
                  const match = matchesFilter(proj);
                  const highlighted =
                    hoveredId === proj.id ||
                    (selectedCategory !== "All" && match);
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
                    className="flex flex-col justify-between rounded-2xl border border-edge-strong bg-rich-crimson p-5 text-band-ink shadow-md transition hover:-translate-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-band-eyebrow">
                        Open Source Profile
                      </span>
                      <ExternalLink className="h-4 w-4 text-band-eyebrow" />
                    </div>
                    <p className="mt-3 font-heading text-lg font-bold">
                      github.com/Aman-2712
                    </p>
                    <p className="mt-1 text-xs text-band-muted">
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
                  ? "border-crimson bg-crimson text-brand-ink"
                  : "border-edge-strong bg-surface text-ink"
              }`}
            >
              <GitHubIcon className="h-5 w-5" />
              <span className="mt-2 font-heading text-lg font-bold tracking-[0.12em] uppercase">
                GitHub Builds
              </span>
              <span
                className={`mt-1 font-mono text-[10px] uppercase tracking-widest ${
                  open ? "text-brand-ink/80" : "text-crimson-bright"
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
                  className="relative mt-6 w-full max-w-xl space-y-3.5 pl-6 border-l-2 border-crimson/45"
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
                        className="absolute -left-6 top-1/2 h-[2px] w-5 bg-crimson/65"
                      />
                      {renderProjectCard(proj, false, false)}
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  );
}
