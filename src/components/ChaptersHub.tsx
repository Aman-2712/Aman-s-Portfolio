"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  FolderGit2,
  GitBranch,
  Layers,
  Mail,
  Sparkles,
  User,
} from "lucide-react";
import { useMios } from "./SiteLayout";

interface ChapterNode {
  id: string;
  href?: string;
  tag: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  // Light-mode radial spoke layout (viewBox 1000x560)
  lineEnd: { x: number; y: number };
  desktopPosClass: string;
  initialOffset: { x: number; y: number };
  // Dark-mode Concentric Orbital Rings (viewBox 900x680, center 450,340)
  orbitRing: 1 | 2;
  orbitAngleDeg: number;
}

const ORBIT_STAGE_W = 900;
const ORBIT_STAGE_H = 680;
const ORBIT_CX = 450;
const ORBIT_CY = 340;
const ORBIT_RINGS = {
  core: 96,
  inner: 185,
  outer: 305,
  perimeter: 332,
} as const;

const CHAPTER_NODES: ChapterNode[] = [
  {
    id: "about",
    href: "/about",
    tag: "01 · Story",
    title: "About & Philosophy",
    desc: "3rd-year engineering, freelancing & ethos.",
    icon: User,
    lineEnd: { x: 165, y: 105 },
    desktopPosClass: "left-0 top-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: 260, y: 165 },
    orbitRing: 2,
    orbitAngleDeg: -148,
  },
  {
    id: "skills",
    href: "/skills",
    tag: "02 · n8n Tree",
    title: "Interactive Skill Tree",
    desc: "Next.js, React, Python & AI Builder nodes.",
    icon: GitBranch,
    lineEnd: { x: 500, y: 95 },
    desktopPosClass:
      "left-1/2 -translate-x-1/2 top-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: 0, y: 185 },
    orbitRing: 1,
    orbitAngleDeg: -90,
  },
  {
    id: "projects",
    href: "/projects",
    tag: "03 · Builds",
    title: "Nexora, HireCue & More",
    desc: "Flagship builds + @Aman-2712 GitHub repos.",
    icon: FolderGit2,
    lineEnd: { x: 835, y: 105 },
    desktopPosClass: "right-0 top-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: -260, y: 165 },
    orbitRing: 2,
    orbitAngleDeg: -32,
  },
  {
    id: "journey",
    href: "/journey",
    tag: "04 · Build Loop",
    title: "Journey & Ownership",
    desc: "8-step build process & interactive milestones.",
    icon: Compass,
    lineEnd: { x: 835, y: 455 },
    desktopPosClass: "right-0 bottom-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: -260, y: -165 },
    orbitRing: 2,
    orbitAngleDeg: 32,
  },
  {
    id: "contact",
    href: "/contact",
    tag: "05 · Connect",
    title: "Socials & Contact",
    desc: "Instagram tree, channels & message form.",
    icon: Mail,
    lineEnd: { x: 500, y: 465 },
    desktopPosClass:
      "left-1/2 -translate-x-1/2 bottom-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: 0, y: -185 },
    orbitRing: 1,
    orbitAngleDeg: 90,
  },
  {
    id: "mios",
    tag: "06 · Personal AI",
    title: "Ask MiOs AI",
    desc: "Chat with AI trained on Shaik's full journey.",
    icon: Sparkles,
    lineEnd: { x: 165, y: 455 },
    desktopPosClass: "left-0 bottom-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: 260, y: -165 },
    orbitRing: 2,
    orbitAngleDeg: 148,
  },
];

function getOrbitPoint(ring: 1 | 2, angleDeg: number) {
  const r = ring === 1 ? ORBIT_RINGS.inner : ORBIT_RINGS.outer;
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: ORBIT_CX + r * Math.cos(rad),
    y: ORBIT_CY + r * Math.sin(rad),
  };
}

export function ChaptersHub() {
  const { openMios, triggerInkNavigate, theme } = useMios();
  const [open, setOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();
  const isDark = theme === "dark";

  const hoveredNode = CHAPTER_NODES.find((n) => n.id === hoveredId);
  const activeRing = hoveredNode?.orbitRing ?? null;

  const renderCardContent = (
    node: ChapterNode,
    isHovered: boolean,
    compact = false
  ) => {
    const Icon = node.icon;
    return (
      <div
        className={`group flex flex-col justify-between rounded-2xl border backdrop-blur-md transition-all duration-300 ${
          compact ? "p-3.5" : "p-4 sm:p-5"
        } ${
          isDark
            ? isHovered
              ? "border-[#F4F7FB] bg-[#0B0D12]/95 -translate-y-0.5 shadow-[0_0_32px_rgba(244,247,251,0.18)]"
              : "border-white/14 bg-[#07080B]/92 shadow-[0_12px_32px_rgba(0,0,0,0.85)] hover:border-[#F4F7FB]/55"
            : isHovered
              ? "border-crimson-bright bg-surface -translate-y-1 shadow-[0_18px_40px_rgba(244,247,251,0.12)]"
              : "border-edge bg-surface shadow-sm hover:border-crimson-bright/70"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-xl border transition-colors ${
              isDark
                ? isHovered
                  ? "border-[#F4F7FB] bg-[#F4F7FB] text-black"
                  : "border-white/15 bg-white/5 text-[#F4F7FB]"
                : isHovered
                  ? "border-crimson bg-crimson text-brand-ink"
                  : "border-edge-strong bg-surface-raised text-crimson-bright"
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span
            className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
              isDark ? "text-[#C4CEDB]" : "text-crimson-bright"
            }`}
          >
            {node.tag}
          </span>
          <ArrowUpRight
            className={`h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
              isDark
                ? "text-[#94A3B8] group-hover:text-[#F4F7FB]"
                : "text-muted group-hover:text-crimson-bright"
            }`}
          />
        </div>

        <h3
          className={`font-heading font-bold text-ink ${
            compact ? "mt-2 text-sm sm:text-base" : "mt-3 text-base sm:text-lg"
          }`}
        >
          {node.title}
        </h3>
        <p
          className={`mt-1 leading-relaxed text-muted ${
            compact ? "text-[11px] line-clamp-2" : "text-xs"
          }`}
        >
          {node.desc}
        </p>
      </div>
    );
  };

  /* ------------------------------------------------------------------ */
  /* DARK THEME: CONCENTRIC ORBITAL RINGS ARCHITECTURE                   */
  /* ------------------------------------------------------------------ */
  if (isDark) {
    const ring1Nodes = CHAPTER_NODES.filter((n) => n.orbitRing === 1);
    const ring2Nodes = CHAPTER_NODES.filter((n) => n.orbitRing === 2);

    return (
      <div className="w-full" data-orbital-layout="chapters">
        {/* DESKTOP CONCENTRIC ORBITAL STAGE (lg+) */}
        <div className="relative mx-auto hidden lg:block w-full max-w-[900px] aspect-[900/680]">
          {/* SVG Concentric Orbital Rings + Polar Satellite Anchors */}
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

            {/* Ring 02 — Outer Satellite Orbit */}
            <motion.circle
              cx={ORBIT_CX}
              cy={ORBIT_CY}
              r={ORBIT_RINGS.outer}
              animate={{
                stroke:
                  activeRing === 2
                    ? "rgba(244, 247, 251, 0.58)"
                    : open
                      ? "rgba(244, 247, 251, 0.24)"
                      : "rgba(244, 247, 251, 0.14)",
                strokeWidth: activeRing === 2 ? 2 : 1.25,
              }}
              transition={{ duration: 0.25 }}
              strokeDasharray="6 6"
            />

            {/* Ring 01 — Inner Pole Orbit */}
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

            {/* Core Orbital Collar Ring */}
            <motion.circle
              cx={ORBIT_CX}
              cy={ORBIT_CY}
              r={ORBIT_RINGS.core}
              stroke="rgba(244, 247, 251, 0.3)"
              strokeWidth="1"
              strokeDasharray="4 6"
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 36, ease: "linear" }}
              style={{ transformOrigin: `${ORBIT_CX}px ${ORBIT_CY}px` }}
            />

            {/* Cardinal Axis Ticks on Perimeter */}
            {[0, 90, 180, 270].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const r1 = ORBIT_RINGS.perimeter - 6;
              const r2 = ORBIT_RINGS.perimeter + 6;
              return (
                <line
                  key={`tick-${deg}`}
                  x1={ORBIT_CX + r1 * Math.cos(rad)}
                  y1={ORBIT_CY + r1 * Math.sin(rad)}
                  x2={ORBIT_CX + r2 * Math.cos(rad)}
                  y2={ORBIT_CY + r2 * Math.sin(rad)}
                  stroke="rgba(244, 247, 251, 0.26)"
                  strokeWidth="1.5"
                />
              );
            })}

            {/* Satellite Markers when Collapsed vs Radial Beams when Expanded */}
            {CHAPTER_NODES.map((node, idx) => {
              const pt = getOrbitPoint(node.orbitRing, node.orbitAngleDeg);
              const isHovered = hoveredId === node.id;

              if (!open) {
                return (
                  <circle
                    key={`idle-marker-${node.id}`}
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
                <g key={`orbital-beam-${node.id}`}>
                  <motion.line
                    x1={ORBIT_CX}
                    y1={ORBIT_CY}
                    x2={pt.x}
                    y2={pt.y}
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: 1,
                      opacity: isHovered ? 0.95 : 0.34,
                    }}
                    transition={{
                      pathLength: {
                        duration: 0.45,
                        delay: idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: { duration: 0.2 },
                    }}
                    stroke="#F4F7FB"
                    strokeWidth={isHovered ? 2.2 : 1.1}
                    strokeLinecap="round"
                  />
                  <motion.circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isHovered ? 6 : 4}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.22 + idx * 0.04 }}
                    fill={isHovered ? "#F4F7FB" : "#000000"}
                    stroke="#F4F7FB"
                    strokeWidth="1.75"
                  />
                </g>
              );
            })}
          </svg>

          {/* Subtle Ring Index Badges when Open */}
          {open && (
            <>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-[24%] top-[49%] -translate-y-1/2 font-mono text-[9px] uppercase tracking-[0.22em] text-[#94A3B8]/80"
              >
                Orbit 01
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-[13%] top-[49%] -translate-y-1/2 font-mono text-[9px] uppercase tracking-[0.22em] text-[#94A3B8]/80"
              >
                Orbit 02
              </span>
            </>
          )}

          {/* Centered Circular CHAPTERS Orbital Core */}
          <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
            <motion.button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              className={`relative flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 p-3 text-center transition-all duration-300 cursor-pointer ${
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
                <Layers className="h-4 w-4" />
              </span>
              <span className="mt-2 font-heading text-sm font-bold tracking-[0.16em] uppercase">
                Chapters
              </span>
              <span
                className={`mt-0.5 font-mono text-[9px] uppercase tracking-wider ${
                  open ? "text-black/75" : "text-[#C4CEDB]"
                }`}
              >
                {open ? "Fold Orbits" : "Orbit (6)"}
              </span>
            </motion.button>
          </div>

          {/* 6 Orbiting Chapter Cards Anchored at Exact Concentric Ring Coordinates */}
          <AnimatePresence>
            {open &&
              CHAPTER_NODES.map((node, idx) => {
                const pt = getOrbitPoint(node.orbitRing, node.orbitAngleDeg);
                const leftPct = (pt.x / ORBIT_STAGE_W) * 100;
                const topPct = (pt.y / ORBIT_STAGE_H) * 100;
                const offsetX = ORBIT_CX - pt.x;
                const offsetY = ORBIT_CY - pt.y;
                const isHovered = hoveredId === node.id;

                return (
                  <div
                    key={node.id}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2 w-[212px] xl:w-[222px]"
                  >
                    <motion.div
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 0.4, x: offsetX, y: offsetY }
                      }
                      animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                      exit={
                        prefersReduced
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.45, x: offsetX, y: offsetY }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 235,
                        damping: 22,
                        delay: idx * 0.05,
                      }}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                    >
                      {node.href ? (
                        <Link
                          href={node.href}
                          onClick={(e) => triggerInkNavigate(node.href!, e)}
                          className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FB]"
                        >
                          {renderCardContent(node, isHovered, true)}
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={openMios}
                          className="block w-full text-left rounded-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FB]"
                        >
                          {renderCardContent(node, isHovered, true)}
                        </button>
                      )}
                    </motion.div>
                  </div>
                );
              })}
          </AnimatePresence>
        </div>

        {/* MOBILE / TABLET CONCENTRIC ORBITAL VIEW (< lg) */}
        <div className="lg:hidden flex flex-col items-center">
          {/* Circular Orbital Hub Header with Concentric SVG Rings */}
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
              {CHAPTER_NODES.map((n, i) => {
                const a = ((i * 60 - 90) * Math.PI) / 180;
                const r = n.orbitRing === 1 ? 78 : 102;
                return (
                  <circle
                    key={`mob-pip-${n.id}`}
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
              className={`relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 p-3 text-center transition-all cursor-pointer ${
                open
                  ? "border-[#F4F7FB] bg-[#F4F7FB] text-black shadow-[0_0_32px_rgba(244,247,251,0.3)]"
                  : "border-[#F4F7FB]/40 bg-[#050608] text-[#F4F7FB] shadow-[0_0_24px_rgba(244,247,251,0.12)]"
              }`}
            >
              <Layers className="h-4 w-4" />
              <span className="mt-1.5 font-heading text-xs font-bold tracking-[0.14em] uppercase">
                Chapters
              </span>
              <span
                className={`mt-0.5 font-mono text-[8.5px] uppercase tracking-wider ${
                  open ? "text-black/75" : "text-[#C4CEDB]"
                }`}
              >
                {open ? "Fold" : "Orbit (6)"}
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
                className="mt-4 w-full max-w-md space-y-5"
              >
                {/* Orbit Ring 01 */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C4CEDB]">
                    <span className="h-2 w-2 rounded-full border border-[#F4F7FB] bg-black" />
                    <span>Orbit 01 · Inner Core Channels</span>
                    <span className="flex-1 border-t border-white/15" />
                  </div>
                  <div className="space-y-2.5 pl-4 border-l border-white/20">
                    {ring1Nodes.map((node) => (
                      <div key={`mob-r1-${node.id}`}>
                        {node.href ? (
                          <Link
                            href={node.href}
                            onClick={(e) => triggerInkNavigate(node.href!, e)}
                            className="block"
                          >
                            {renderCardContent(node, false, true)}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={openMios}
                            className="block w-full text-left cursor-pointer"
                          >
                            {renderCardContent(node, false, true)}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Orbit Ring 02 */}
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C4CEDB]">
                    <span className="h-2 w-2 rounded-full bg-[#F4F7FB]" />
                    <span>Orbit 02 · Outer Satellites</span>
                    <span className="flex-1 border-t border-dashed border-white/15" />
                  </div>
                  <div className="space-y-2.5 pl-4 border-l border-dashed border-white/20">
                    {ring2Nodes.map((node) => (
                      <div key={`mob-r2-${node.id}`}>
                        {node.href ? (
                          <Link
                            href={node.href}
                            onClick={(e) => triggerInkNavigate(node.href!, e)}
                            className="block"
                          >
                            {renderCardContent(node, false, true)}
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={openMios}
                            className="block w-full text-left cursor-pointer"
                          >
                            {renderCardContent(node, false, true)}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /* LIGHT THEME: ORIGINAL RADIAL SPOKE MINDMAP                          */
  /* ------------------------------------------------------------------ */
  return (
    <div className="w-full">
      {/* DESKTOP RADIAL MINDMAP HUB (lg+) */}
      <div className="relative mx-auto hidden lg:block h-[560px] w-full max-w-5xl">
        {/* Animated SVG Spokes Radiating from Center (500, 280) */}
        <svg
          viewBox="0 0 1000 560"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {CHAPTER_NODES.map((node, idx) => {
            const activeSpoke = hoveredId === node.id;
            const pathD = `M 500 280 L ${node.lineEnd.x} ${node.lineEnd.y}`;
            return (
              <g key={`spoke-${node.id}`}>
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
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: 1,
                      opacity: activeSpoke ? 1 : 0.78,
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
                {open && (
                  <motion.circle
                    cx={node.lineEnd.x}
                    cy={node.lineEnd.y}
                    r={activeSpoke ? 6 : 4}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + idx * 0.05 }}
                    fill={
                      activeSpoke
                        ? "var(--brand-crimson-bright)"
                        : "var(--bg-canvas)"
                    }
                    stroke="var(--brand-crimson-bright)"
                    strokeWidth="2"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Centered Master CHAPTERS Box */}
        <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <motion.button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className={`relative flex h-36 w-56 xl:w-60 flex-col items-center justify-center rounded-2xl border-2 px-4 text-center transition-all duration-300 cursor-pointer ${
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
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                open
                  ? "bg-brand-ink text-crimson"
                  : "bg-crimson/15 text-crimson-bright"
              }`}
            >
              <Layers className="h-5 w-5" />
            </span>
            <span className="mt-2.5 font-heading text-xl font-bold tracking-[0.14em] uppercase">
              Chapters
            </span>
            <span
              className={`mt-1 whitespace-nowrap font-mono text-[9.5px] xl:text-[10px] uppercase tracking-wider ${
                open ? "text-brand-ink/80" : "text-crimson-bright"
              }`}
            >
              {open ? "6 Connected · Click to Fold" : "Click to Expand (6)"}
            </span>
          </motion.button>
        </div>

        {/* 6 Animated Radial Chapter Satellites */}
        <AnimatePresence>
          {open &&
            CHAPTER_NODES.map((node, idx) => {
              const isHovered = hoveredId === node.id;
              return (
                <motion.div
                  key={node.id}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : {
                          opacity: 0,
                          scale: 0.45,
                          x: node.initialOffset.x,
                          y: node.initialOffset.y,
                        }
                  }
                  animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.5,
                          x: node.initialOffset.x,
                          y: node.initialOffset.y,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 22,
                    delay: idx * 0.055,
                  }}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`absolute z-10 ${node.desktopPosClass}`}
                >
                  {node.href ? (
                    <Link
                      href={node.href}
                      onClick={(e) => triggerInkNavigate(node.href!, e)}
                      className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
                    >
                      {renderCardContent(node, isHovered)}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={openMios}
                      className="block w-full text-left rounded-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
                    >
                      {renderCardContent(node, isHovered)}
                    </button>
                  )}
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>

      {/* MOBILE / TABLET CONNECTED HUB VIEW (< lg) */}
      <div className="lg:hidden flex flex-col items-center">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className={`flex w-full max-w-xs flex-col items-center justify-center rounded-2xl border-2 px-6 py-5 text-center shadow-md transition-all cursor-pointer ${
            open
              ? "border-crimson bg-crimson text-brand-ink"
              : "border-edge-strong bg-surface text-ink"
          }`}
        >
          <Layers className="h-5 w-5" />
          <span className="mt-2 font-heading text-lg font-bold tracking-[0.14em] uppercase">
            Chapters
          </span>
          <span
            className={`mt-1 font-mono text-[10px] uppercase tracking-widest ${
              open ? "text-brand-ink/80" : "text-crimson-bright"
            }`}
          >
            {open ? "6 Connected · Tap to Close" : "Tap to Expand (6)"}
          </span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3 }}
              className="relative mt-6 w-full max-w-md space-y-3 pl-6 border-l-2 border-crimson/45"
            >
              {CHAPTER_NODES.map((node, idx) => (
                <motion.div
                  key={`mob-${node.id}`}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 top-1/2 h-[2px] w-5 bg-crimson/65"
                  />
                  {node.href ? (
                    <Link
                      href={node.href}
                      onClick={(e) => triggerInkNavigate(node.href!, e)}
                      className="block"
                    >
                      {renderCardContent(node, false)}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={openMios}
                      className="block w-full text-left cursor-pointer"
                    >
                      {renderCardContent(node, false)}
                    </button>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
