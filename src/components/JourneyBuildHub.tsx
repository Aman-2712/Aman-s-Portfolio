"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Compass } from "lucide-react";
import { JOURNEY_STAGES } from "@/data/portfolio";

interface LoopPlacement {
  lineEnd: { x: number; y: number };
  desktopPosClass: string;
  initialOffset: { x: number; y: number };
}

// 8-Step clockwise loop surrounding the dead-center (500, 340) "HOW I BUILD" hub
const BUILD_LOOP_PLACEMENTS: LoopPlacement[] = [
  {
    // 1. Identify a problem (Top-Left)
    lineEnd: { x: 165, y: 105 },
    desktopPosClass: "left-0 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 260, y: 215 },
  },
  {
    // 2. Explore all possible ways to solve it (Top-Center)
    lineEnd: { x: 500, y: 95 },
    desktopPosClass: "left-1/2 -translate-x-1/2 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 0, y: 230 },
  },
  {
    // 3. Explore and solve all the cons of the problem (Top-Right)
    lineEnd: { x: 835, y: 105 },
    desktopPosClass: "right-0 top-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: -260, y: 215 },
  },
  {
    // 4. Describe the tech stack needed (Mid-Right)
    lineEnd: { x: 835, y: 340 },
    desktopPosClass: "right-0 top-1/2 -translate-y-1/2 w-[265px] xl:w-[285px]",
    initialOffset: { x: -260, y: 0 },
  },
  {
    // 5. Get a PRD ready for the project (Bottom-Right)
    lineEnd: { x: 835, y: 575 },
    desktopPosClass: "right-0 bottom-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: -260, y: -215 },
  },
  {
    // 6. Build the solution (Bottom-Center)
    lineEnd: { x: 500, y: 585 },
    desktopPosClass:
      "left-1/2 -translate-x-1/2 bottom-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 0, y: -230 },
  },
  {
    // 7. Introduce it to the world (Bottom-Left)
    lineEnd: { x: 165, y: 575 },
    desktopPosClass: "left-0 bottom-0 w-[265px] xl:w-[285px]",
    initialOffset: { x: 260, y: -215 },
  },
  {
    // 8. Keep making it better (Mid-Left)
    lineEnd: { x: 165, y: 340 },
    desktopPosClass: "left-0 top-1/2 -translate-y-1/2 w-[265px] xl:w-[285px]",
    initialOffset: { x: 260, y: 0 },
  },
];

export function JourneyBuildHub() {
  const [open, setOpen] = useState(true);
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const prefersReduced = useReducedMotion();

  const renderStepCard = (idx: number, isActive: boolean) => {
    const stage = JOURNEY_STAGES[idx];
    return (
      <button
        type="button"
        onClick={() => setSelectedIdx(idx)}
        onMouseEnter={() => setSelectedIdx(idx)}
        aria-pressed={isActive}
        className={`w-full text-left rounded-2xl border p-4 transition-all duration-300 cursor-pointer touch-manipulation ${
          isActive
            ? "border-crimson bg-crimson text-brand-ink -translate-y-0.5 shadow-[0_18px_40px_rgba(244,247,251,0.16)]"
            : "border-edge bg-surface text-ink shadow-sm hover:border-crimson-bright/65"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-mono text-xs font-bold ${
              isActive ? "text-brand-ink/80" : "text-crimson-bright"
            }`}
          >
            STEP 0{idx + 1}
          </span>
          <span
            className={`h-2 w-2 rounded-full ${
              isActive ? "bg-brand-ink" : "bg-crimson/35"
            }`}
          />
        </div>
        <h4 className="mt-1.5 font-heading text-sm sm:text-[15px] font-bold leading-snug">
          {stage.title}
        </h4>
        <p
          className={`mt-1 text-xs leading-relaxed ${
            isActive ? "text-brand-ink/75" : "text-muted"
          }`}
        >
          {stage.detail}
        </p>
      </button>
    );
  };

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
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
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
                    stroke={activeSpoke ? "var(--brand-crimson-bright)" : "var(--brand-crimson)"}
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
