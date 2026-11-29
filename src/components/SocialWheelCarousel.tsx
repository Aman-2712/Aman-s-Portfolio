"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCw } from "lucide-react";
import { SOCIAL_LINKS, SocialLinkItem } from "@/data/portfolio";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "./BrandIcons";

function WheelSocialIcon({
  platform,
  className = "h-5 w-5",
}: {
  platform: SocialLinkItem["platform"];
  className?: string;
}) {
  if (platform === "LinkedIn") return <LinkedInIcon className={className} />;
  if (platform === "GitHub") return <GitHubIcon className={className} />;
  if (platform === "Instagram") return <InstagramIcon className={className} />;
  return <XIcon className={className} />;
}

const TOTAL = SOCIAL_LINKS.length;
const STEP_ANGLE = 360 / TOTAL;

export function SocialWheelCarousel() {
  const prefersReduced = Boolean(useReducedMotion());
  const [activeIdx, setActiveIdx] = useState(0);
  const [wheelDeg, setWheelDeg] = useState(0);

  const rotateTo = (nextRawIdx: number) => {
    const normalized = ((nextRawIdx % TOTAL) + TOTAL) % TOTAL;
    let delta = normalized - activeIdx;
    if (delta > TOTAL / 2) delta -= TOTAL;
    if (delta < -TOTAL / 2) delta += TOTAL;

    setActiveIdx(normalized);
    setWheelDeg((prev) => prev - delta * STEP_ANGLE);
  };

  const stepPrev = () => {
    const prevIdx = (activeIdx - 1 + TOTAL) % TOTAL;
    setActiveIdx(prevIdx);
    setWheelDeg((prev) => prev + STEP_ANGLE);
  };

  const stepNext = () => {
    const nextIdx = (activeIdx + 1) % TOTAL;
    setActiveIdx(nextIdx);
    setWheelDeg((prev) => prev - STEP_ANGLE);
  };

  const activeItem = SOCIAL_LINKS[activeIdx];
  const springCfg = prefersReduced
    ? { duration: 0.1 }
    : { type: "spring" as const, stiffness: 190, damping: 24, mass: 0.9 };

  return (
    <div
      aria-label="Circular Social Media Wheel Carousel"
      className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
    >
      {/* LEFT: True 360° Rotating Orbital Wheel */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div className="relative flex h-[276px] w-[276px] sm:h-[368px] sm:w-[368px] xl:h-[404px] xl:w-[404px] items-center justify-center select-none">
          {/* Outer Static Bezel Track + 12 O'Clock Focal Pointer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 rounded-full border border-white/15 bg-[#2A050A]/45 shadow-[inset_0_0_50px_rgba(20,3,6,0.55)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[19%] rounded-full border border-dashed border-amber-200/20"
          />

          {/* 12 O'Clock Active Selection Marker Notch */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
          >
            <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.8)]" />
          </div>

          {/* Rotating Wheel Turntable Layer */}
          <motion.div
            animate={{ rotate: wheelDeg }}
            transition={springCfg}
            className="relative h-full w-full"
          >
            {/* Radial Spokes SVG rotating cleanly with the wheel */}
            <svg
              viewBox="0 0 400 400"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              fill="none"
            >
              {SOCIAL_LINKS.map((item, idx) => {
                const rad = (idx * STEP_ANGLE * Math.PI) / 180;
                const x2 = 200 + 160 * Math.sin(rad);
                const y2 = 200 - 160 * Math.cos(rad);
                const isActive = idx === activeIdx;
                return (
                  <line
                    key={`spoke-${item.id}`}
                    x1="200"
                    y1="200"
                    x2={x2}
                    y2={y2}
                    stroke={
                      isActive
                        ? "rgba(252,211,77,0.65)"
                        : "rgba(236,233,226,0.16)"
                    }
                    strokeWidth={isActive ? "2.4" : "1.4"}
                    strokeDasharray={isActive ? undefined : "4 5"}
                  />
                );
              })}
            </svg>

            {/* 6 Orbital Social Icon Buttons Positioned Around Perimeter */}
            {SOCIAL_LINKS.map((item, idx) => {
              const rad = (idx * STEP_ANGLE * Math.PI) / 180;
              const leftPct = 50 + 40 * Math.sin(rad);
              const topPct = 50 - 40 * Math.cos(rad);
              const isActive = idx === activeIdx;

              return (
                <button
                  key={`wheel-node-${item.id}`}
                  type="button"
                  onClick={() => rotateTo(idx)}
                  aria-label={`Select ${item.label} (${item.handle})`}
                  aria-pressed={isActive}
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                  }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-full touch-manipulation"
                >
                  {/* Counter-rotate icon housing so glyphs always remain upright */}
                  <motion.span
                    animate={{
                      rotate: -wheelDeg,
                      scale: isActive ? 1.15 : 1,
                    }}
                    transition={springCfg}
                    className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border-2 transition-colors duration-200 ${
                      isActive
                        ? "border-amber-300 bg-[#F7F5F0] text-[#7A121D] shadow-[0_0_28px_rgba(252,211,77,0.42)]"
                        : "border-white/25 bg-[#460911] text-[#ECE9E2] hover:border-amber-200/75 hover:bg-[#7A121D]"
                    }`}
                  >
                    <WheelSocialIcon
                      platform={item.platform}
                      className="h-5 w-5 sm:h-6 sm:w-6"
                    />
                  </motion.span>
                </button>
              );
            })}
          </motion.div>

          {/* Center Wheel Hub Axle (Stays Stationary & Displays Active Telemetry) */}
          <div className="pointer-events-none absolute z-10 flex h-24 w-24 sm:h-32 sm:w-32 flex-col items-center justify-center rounded-full border border-white/20 bg-gradient-to-b from-[#66111A] to-[#2B060B] p-3 text-center shadow-[0_14px_38px_rgba(12,2,4,0.65)]">
            <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-amber-300">
              0{activeIdx + 1} / 0{TOTAL}
            </span>
            <span className="mt-1 line-clamp-1 max-w-full font-heading text-xs sm:text-sm font-bold text-[#F7F5F0]">
              {activeItem.tag || activeItem.platform}
            </span>
            <span className="mt-1 inline-flex items-center gap-1 font-mono text-[8px] sm:text-[9px] uppercase tracking-wider text-[#E3DFD6]/75">
              <RotateCw className="h-2.5 w-2.5 text-amber-200" />
              Dial
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT: Active Wheel Spotlight Card + Controls */}
      <div className="lg:col-span-6 space-y-5">
        <div className="rounded-3xl border border-[#1A1414]/10 bg-[#F7F5F0] p-6 sm:p-8 text-[#1A1414] shadow-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={prefersReduced ? false : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, x: -16 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#7A121D]/20 bg-[#ECE9E2] text-[#7A121D]">
                    <WheelSocialIcon
                      platform={activeItem.platform}
                      className="h-5 w-5"
                    />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-[#7A121D]">
                      Channel 0{activeIdx + 1}
                    </span>
                    <h2 className="font-heading text-xl sm:text-2xl font-bold text-[#1A1414]">
                      {activeItem.label}
                    </h2>
                  </div>
                </div>

                {activeItem.tag && (
                  <span className="rounded-full border border-[#7A121D]/25 bg-[#7A121D]/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7A121D]">
                    {activeItem.tag}
                  </span>
                )}
              </div>

              <div className="rounded-2xl border border-[#1A1414]/10 bg-[#ECE9E2]/70 p-4 sm:p-5">
                <p className="font-mono text-xs sm:text-sm font-bold text-[#7A121D]">
                  {activeItem.handle}
                </p>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#433B37]">
                  {activeItem.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a
                  href={activeItem.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#7A121D] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] shadow-sm transition hover:bg-[#580B13]"
                >
                  <span>Visit Profile</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <span className="font-mono text-[11px] text-[#5A504B]">
                  Click any icon on the wheel to spin
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Wheel Rotation Controls + Quick Selector Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={stepPrev}
              aria-label="Rotate wheel to previous social account"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs font-semibold text-[#F7F5F0] transition hover:bg-[#ECE9E2] hover:text-[#5C0E16] cursor-pointer touch-manipulation"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={stepNext}
              aria-label="Rotate wheel to next social account"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 font-mono text-xs font-semibold text-[#F7F5F0] transition hover:bg-[#ECE9E2] hover:text-[#5C0E16] cursor-pointer touch-manipulation"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            {SOCIAL_LINKS.map((item, idx) => (
              <button
                key={`dot-${item.id}`}
                type="button"
                onClick={() => rotateTo(idx)}
                aria-label={`Jump to ${item.label}`}
                aria-current={idx === activeIdx ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all cursor-pointer touch-manipulation ${
                  idx === activeIdx
                    ? "w-7 bg-amber-300"
                    : "w-2.5 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
