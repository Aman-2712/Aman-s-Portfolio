"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Compass } from "lucide-react";
import { JOURNEY_STAGES } from "@/data/portfolio";
import { useMios } from "./SiteLayout";

interface LoopPlacement {
  lineEnd: { x: number; y: number };
  desktopPosClass: string;
  initialOffset: { x: number; y: number };
  orbitRing: 1 | 2;
  orbitAngleDeg: number;
}

const ORBIT_STAGE_W = 920;
const ORBIT_STAGE_H = 760;
const ORBIT_CX = 460;
const ORBIT_CY = 380;
const ORBIT_RINGS = {
  core: 96,
  inner: 210,
  outer: 335,
  perimeter: 370,
} as const;

// 8-Step clockwise loop across Light Radial Spokes & Dark Concentric Orbital Rings
const BUILD_LOOP_PLACEMENTS: LoopPlacement[] = [
  {
    // 1. Identify a problem (Orbit 01 North Pole · 12:00 / Light Top-Left)
    lineEnd: { x: 165, y: 105 },
    desktopPosClass: "left-0 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 260, y: 215 },
    orbitRing: 1,
    orbitAngleDeg: -90,
  },
  {
    // 2. Explore all possible ways (Orbit 02 · 1:30)
    lineEnd: { x: 500, y: 95 },
    desktopPosClass: "left-1/2 -translate-x-1/2 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 0, y: 230 },
    orbitRing: 2,
    orbitAngleDeg: -34,
  },
  {
    // 3. Explore and solve all cons (Orbit 02 · 3:00)
    lineEnd: { x: 835, y: 105 },
    desktopPosClass: "right-0 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: -260, y: 215 },
    orbitRing: 2,
    orbitAngleDeg: 0,
  },
  {
    // 4. Describe tech stack (Orbit 02 · 4:30)
    lineEnd: { x: 835, y: 340 },
    desktopPosClass: "right-0 top-1/2 -translate-y-1/2 w-[265px] xl:w-[285px]",
    initialOffset: { x: -260, y: 0 },
    orbitRing: 2,
    orbitAngleDeg: 34,
  },
  {
    // 5. Get a PRD ready (Orbit 01 South Pole · 6:00)
    lineEnd: { x: 835, y: 575 },
    desktopPosClass: "right-0 bottom-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: -260, y: -215 },
    orbitRing: 1,
    orbitAngleDeg: 90,
  },
  {
    // 6. Build the solution (Orbit 02 · 7:30)
    lineEnd: { x: 500, y: 585 },
    desktopPosClass:
      "left-1/2 -translate-x-1/2 bottom-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 0, y: -230 },
    orbitRing: 2,
    orbitAngleDeg: 146,
  },
  {
    // 7. Introduce it to the world (Orbit 02 · 9:00)
    lineEnd: { x: 165, y: 575 },
    desktopPosClass: "left-0 bottom-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 260, y: -215 },
    orbitRing: 2,
    orbitAngleDeg: 180,
  },
  {
    // 8. Keep making it better (Orbit 02 · 10:30)
    lineEnd: { x: 165, y: 340 },
    desktopPosClass: "left-0 top-1/2 -translate-y-1/2 w-[265px] xl:w-[285px]",
    initialOffset: { x: 260, y: 0 },
    orbitRing: 2,
    orbitAngleDeg: -146,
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

export function JourneyBuildHub() {
  const { theme } = useMios();
  const [open, setOpen] = useState(true);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const prefersReduced = useReducedMotion();
  const isDark = theme === "dark";

  const activeOrbitRing = BUILD_LOOP_PLACEMENTS[selectedIdx]?.orbitRing ?? 1;

  const renderStepCard = (
    idx: number,
    isActive: boolean,
    compact = false
  ) => {
    const stage = JOURNEY_STAGES[idx];
    return (
      <button
        type="button"
        onClick={() => setSelectedIdx(idx)}
        onMouseEnter={() => setSelectedIdx(idx)}
        aria-pressed={isActive}
        className={`w-full text-left rounded-2xl border backdrop-blur-md transition-all duration-300 cursor-pointer touch-manipulation ${
          compact ? "p-3.5" : "p-4"
        } ${
          isDark
            ? isActive
              ? "border-[#F4F7FB] bg-[#F4F7FB] text-black -translate-y-0.5 shadow-[0_0_32px_rgba(244,247,251,0.28)]"
              : "border-white/14 bg-[#07080B]/92 text-[#F4F7FB] shadow-[0_12px_32px_rgba(0,0,0,0.85)] hover:border-[#F4F7FB]/55"
            : isActive
              ? "border-crimson bg-crimson text-brand-ink -translate-y-0.5 shadow-[0_18px_40px_rgba(244,247,251,0.16)]"
              : "border-edge bg-surface text-ink shadow-sm hover:border-crimson-bright/65"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-mono text-[11px] font-bold ${
              isDark
                ? isActive
                  ? "text-black/75"
                  : "text-[#C4CEDB]"
                : isActive
                  ? "text-brand-ink/80"
                  : "text-crimson-bright"
            }`}
          >
            STEP 0{idx + 1}
          </span>
          <span
            className={`h-2 w-2 rounded-full ${
              isDark
                ? isActive
                  ? "bg-black"
                  : "bg-[#F4F7FB]/35"
                : isActive
                  ? "bg-brand-ink"
                  : "bg-crimson/35"
            }`}
          />
        </div>
        <h4
          className={`mt-1.5 font-heading font-bold leading-snug ${
            compact ? "text-xs sm:text-sm" : "text-sm sm:text-[15px]"
          }`}
        >
          {stage.title}
        </h4>
        <p
          className={`mt-1 leading-relaxed ${
            compact ? "text-[11px] line-clamp-2" : "text-xs"
          } ${
            isDark
              ? isActive
                ? "text-black/75"
                : "text-[#94A3B8]"
              : isActive
                ? "text-brand-ink/75"
                : "text-muted"
          }`}
        >
          {stage.detail}
        </p>
      </button>
    );
  };

  /* ------------------------------------------------------------------ */
  /* DARK THEME: 8-STEP CLOCKWISE CONCENTRIC ORBITAL RINGS              */
  /* ------------------------------------------------------------------ */
  if (isDark) {
    return (
      <div className="space-y-8" data-orbital-layout="journey">
        {/* DESKTOP CLOCKWISE ORBITAL STAGE (lg+) */}
        <div className="relative mx-auto hidden lg:block w-full max-w-[920px] aspect-[920/760]">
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

            {/* Orbit Ring 02 (Outer Clockwise Satellites) */}
            <motion.circle
              cx={ORBIT_CX}
              cy={ORBIT_CY}
              r={ORBIT_RINGS.outer}
              animate={{
                stroke:
                  activeOrbitRing === 2
                    ? "rgba(244, 247, 251, 0.58)"
                    : open
                      ? "rgba(244, 247, 251, 0.24)"
                      : "rgba(244, 247, 251, 0.14)",
                strokeWidth: activeOrbitRing === 2 ? 2 : 1.25,
              }}
              transition={{ duration: 0.25 }}
              strokeDasharray="6 6"
            />

            {/* Orbit Ring 01 (North & South Polar Milestones) */}
            <motion.circle
              cx={ORBIT_CX}
              cy={ORBIT_CY}
              r={ORBIT_RINGS.inner}
              animate={{
                stroke:
                  activeOrbitRing === 1
                    ? "rgba(244, 247, 251, 0.68)"
                    : open
                      ? "rgba(244, 247, 251, 0.28)"
                      : "rgba(244, 247, 251, 0.18)",
                strokeWidth: activeOrbitRing === 1 ? 2 : 1.25,
              }}
              transition={{ duration: 0.25 }}
            />

            {/* Core Dashed Orbital Halo */}
            <motion.circle
              cx={ORBIT_CX}
              cy={ORBIT_CY}
              r={ORBIT_RINGS.core}
              stroke="rgba(244, 247, 251, 0.3)"
              strokeWidth="1"
              strokeDasharray="4 6"
              animate={prefersReduced ? undefined : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 38, ease: "linear" }}
              style={{ transformOrigin: `${ORBIT_CX}px ${ORBIT_CY}px` }}
            />

            {/* Radial Beams + Satellite Anchors */}
            {JOURNEY_STAGES.map((stage, idx) => {
              const slot = BUILD_LOOP_PLACEMENTS[idx];
              if (!slot) return null;
              const pt = getOrbitPoint(slot.orbitRing, slot.orbitAngleDeg);
              const activeSpoke = selectedIdx === idx;

              if (!open) {
                return (
                  <circle
                    key={`idle-j-${stage.step}`}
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
                <g key={`step-orbit-${stage.step}`}>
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
                      opacity: activeSpoke ? 0.95 : 0.32,
                    }}
                    transition={{
                      pathLength: {
                        duration: 0.45,
                        delay: idx * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: { duration: 0.2 },
                    }}
                    stroke="#F4F7FB"
                    strokeWidth={activeSpoke ? 2.2 : 1.1}
                    strokeLinecap="round"
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={activeSpoke ? 6 : 4}
                    fill={activeSpoke ? "#F4F7FB" : "#000000"}
                    stroke="#F4F7FB"
                    strokeWidth="1.6"
                  />
                </g>
              );
            })}
          </svg>

          {/* Centered Circular HOW I BUILD Orbital Core */}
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
                <Compass className="h-4 w-4" />
              </span>
              <span className="mt-2 font-heading text-xs font-bold tracking-[0.14em] uppercase">
                How I Build
              </span>
              <span
                className={`mt-0.5 font-mono text-[9px] uppercase tracking-wider ${
                  open ? "text-black/75" : "text-[#C4CEDB]"
                }`}
              >
                {open ? "Fold Loop" : "Orbit (8)"}
              </span>
            </motion.button>
          </div>

          {/* 8 Clockwise Step Cards Anchored on Orbit Rings 01 & 02 */}
          <AnimatePresence>
            {open &&
              JOURNEY_STAGES.map((stage, idx) => {
                const slot = BUILD_LOOP_PLACEMENTS[idx];
                if (!slot) return null;
                const pt = getOrbitPoint(slot.orbitRing, slot.orbitAngleDeg);
                const leftPct = (pt.x / ORBIT_STAGE_W) * 100;
                const topPct = (pt.y / ORBIT_STAGE_H) * 100;
                const offsetX = ORBIT_CX - pt.x;
                const offsetY = ORBIT_CY - pt.y;

                return (
                  <div
                    key={`orbital-step-${stage.step}`}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2 w-[206px] xl:w-[216px]"
                  >
                    <motion.div
                      initial={
                        prefersReduced
                          ? { opacity: 1 }
                          : { opacity: 0, scale: 0.42, x: offsetX, y: offsetY }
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
                        delay: idx * 0.045,
                      }}
                    >
                      {renderStepCard(idx, selectedIdx === idx, true)}
                    </motion.div>
                  </div>
                );
              })}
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
              {JOURNEY_STAGES.map((stage, idx) => {
                const a = ((idx * 45 - 90) * Math.PI) / 180;
                const r = idx === 0 || idx === 4 ? 78 : 102;
                const activeDot = selectedIdx === idx;
                return (
                  <circle
                    key={`mob-jpip-${stage.step}`}
                    cx={130 + r * Math.cos(a)}
                    cy={110 + r * Math.sin(a)}
                    r={activeDot ? "4.5" : "3"}
                    fill={activeDot ? "#F4F7FB" : "#000000"}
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
              <Compass className="h-4 w-4" />
              <span className="mt-1.5 font-heading text-xs font-bold tracking-[0.12em] uppercase leading-tight">
                How I Build
              </span>
              <span
                className={`mt-0.5 font-mono text-[8.5px] uppercase tracking-wider ${
                  open ? "text-black/75" : "text-[#C4CEDB]"
                }`}
              >
                {open ? "Fold" : "Orbit (8)"}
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
                className="mt-4 w-full max-w-xl space-y-2.5 pl-4 border-l border-dashed border-white/20"
              >
                {JOURNEY_STAGES.map((stage, idx) => (
                  <motion.div
                    key={`mob-dark-step-${stage.step}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                  >
                    {renderStepCard(idx, selectedIdx === idx, true)}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------------ */
  /* LIGHT THEME: ORIGINAL RADIAL 8-STEP LOOP                           */
  /* ------------------------------------------------------------------ */
  return (
    <div className="space-y-8">
      {/* DESKTOP 8-NODE CLOCKWISE RADIAL LOOP (lg+) */}
      <div className="relative mx-auto hidden lg:block h-[690px] w-full max-w-5xl">
        <svg
          viewBox="0 0 1000 680"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {JOURNEY_STAGES.map((stage, idx) => {
            const slot = BUILD_LOOP_PLACEMENTS[idx];
            if (!slot) return null;
            const activeSpoke = selectedIdx === idx;
            const pathD = `M 500 340 L ${slot.lineEnd.x} ${slot.lineEnd.y}`;
            return (
              <g key={`step-spoke-${stage.step}`}>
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
                      opacity: activeSpoke ? 1 : 0.72,
                    }}
                    transition={{
                      pathLength: {
                        duration: 0.5,
                        delay: idx * 0.05,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: { duration: 0.2 },
                    }}
                    stroke={
                      activeSpoke
                        ? "var(--brand-crimson-bright)"
                        : "var(--brand-crimson)"
                    }
                    strokeWidth={activeSpoke ? 3.2 : 2}
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Centered Master HOW I BUILD Hub */}
        <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <motion.button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className={`relative flex h-36 w-56 xl:w-60 flex-col items-center justify-center rounded-2xl border-2 px-4 text-center transition-all duration-300 cursor-pointer touch-manipulation ${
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
              <Compass className="h-5 w-5" />
            </span>
            <span className="mt-2.5 font-heading text-lg font-bold tracking-[0.12em] uppercase">
              How I Build
            </span>
            <span
              className={`mt-1 whitespace-nowrap font-mono text-[9.5px] xl:text-[10px] uppercase tracking-wider ${
                open ? "text-brand-ink/80" : "text-crimson-bright"
              }`}
            >
              {open ? "8-Step Loop · Click to Fold" : "Click to Expand (8)"}
            </span>
          </motion.button>
        </div>

        {/* 8 Orbiting Build Structure Steps */}
        <AnimatePresence>
          {open &&
            JOURNEY_STAGES.map((stage, idx) => {
              const slot = BUILD_LOOP_PLACEMENTS[idx];
              if (!slot) return null;
              return (
                <motion.div
                  key={`desktop-step-${stage.step}`}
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
                    delay: idx * 0.045,
                  }}
                  className={`absolute z-10 ${slot.desktopPosClass}`}
                >
                  {renderStepCard(idx, selectedIdx === idx)}
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>

      {/* MOBILE / TABLET CONNECTED TREE VIEW (< lg) */}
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
          <Compass className="h-5 w-5" />
          <span className="mt-2 font-heading text-lg font-bold tracking-[0.12em] uppercase">
            How I Build
          </span>
          <span
            className={`mt-1 font-mono text-[10px] uppercase tracking-widest ${
              open ? "text-brand-ink/80" : "text-crimson-bright"
            }`}
          >
            {open ? "8-Step Loop · Tap to Close" : "Tap to Expand (8)"}
          </span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3 }}
              className="relative mt-6 w-full max-w-xl space-y-3 pl-6 border-l-2 border-crimson/45"
            >
              {JOURNEY_STAGES.map((stage, idx) => (
                <motion.div
                  key={`mob-step-${stage.step}`}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 top-1/2 h-[2px] w-5 bg-crimson/65"
                  />
                  {renderStepCard(idx, selectedIdx === idx)}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
