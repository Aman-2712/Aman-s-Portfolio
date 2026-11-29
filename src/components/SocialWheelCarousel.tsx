"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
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

const ORB_VISUALS: Record<
  string,
  { gradient: string; accent: string; ringGlow: string }
> = {
  linkedin: {
    gradient: "from-[#22487A] via-[#13294B] to-[#0A1628]",
    accent: "bg-sky-300/20",
    ringGlow: "shadow-[0_0_28px_rgba(125,211,252,0.35)]",
  },
  github: {
    gradient: "from-[#352B56] via-[#1F1836] to-[#100B1E]",
    accent: "bg-violet-300/20",
    ringGlow: "shadow-[0_0_28px_rgba(196,181,253,0.38)]",
  },
  x: {
    gradient: "from-[#3E1B28] via-[#240D16] to-[#12050A]",
    accent: "bg-rose-300/20",
    ringGlow: "shadow-[0_0_28px_rgba(253,164,175,0.32)]",
  },
  "ig-personal": {
    gradient: "from-[#9A2340] via-[#651328] to-[#2F0712]",
    accent: "bg-amber-200/20",
    ringGlow: "shadow-[0_0_28px_rgba(252,211,77,0.38)]",
  },
  "ig-nexora": {
    gradient: "from-[#17554B] via-[#0E3630] to-[#071D1A]",
    accent: "bg-emerald-300/20",
    ringGlow: "shadow-[0_0_28px_rgba(110,231,183,0.35)]",
  },
  "ig-motivation": {
    gradient: "from-[#8E1622] via-[#5A0C15] to-[#280408]",
    accent: "bg-amber-300/25",
    ringGlow: "shadow-[0_0_32px_rgba(252,211,77,0.45)]",
  },
};

const TOTAL = SOCIAL_LINKS.length;

function wrapDelta(idx: number, wheelVal: number, total: number): number {
  let d = (((idx - wheelVal) % total) + total) % total;
  if (d > total / 2) d -= total;
  return d;
}

interface WheelGeometry {
  width: number;
  stageHeight: number;
  radius: number;
  angleStepDeg: number;
  apexY: number;
  orbSize: number;
}

function getWheelGeometry(stageWidth: number): WheelGeometry {
  if (stageWidth < 430) {
    return {
      width: stageWidth,
      stageHeight: 278,
      radius: 235,
      angleStepDeg: 31,
      apexY: 60,
      orbSize: 70,
    };
  }
  if (stageWidth < 740) {
    return {
      width: stageWidth,
      stageHeight: 310,
      radius: 370,
      angleStepDeg: 28,
      apexY: 68,
      orbSize: 80,
    };
  }
  return {
    width: stageWidth,
    stageHeight: 332,
    radius: 520,
    angleStepDeg: 27,
    apexY: 74,
    orbSize: 88,
  };
}

interface WheelOrbProps {
  item: SocialLinkItem;
  index: number;
  wheelPos: MotionValue<number>;
  isActive: boolean;
  geometry: WheelGeometry;
  onSelect: (index: number) => void;
}

function WheelOrb({
  item,
  index,
  wheelPos,
  isActive,
  geometry,
  onSelect,
}: WheelOrbProps) {
  const { radius, angleStepDeg, apexY, orbSize } = geometry;

  const delta = useTransform(wheelPos, (v) => wrapDelta(index, v, TOTAL));
  const x = useTransform(
    delta,
    (d) => radius * Math.sin((d * angleStepDeg * Math.PI) / 180)
  );
  const y = useTransform(
    delta,
    (d) => apexY + radius * (1 - Math.cos((d * angleStepDeg * Math.PI) / 180))
  );
  const scale = useTransform(
    delta,
    [-2.5, -1, 0, 1, 2.5],
    [0.58, 0.78, 1.04, 0.78, 0.58]
  );
  const opacity = useTransform(
    delta,
    [-2.55, -2.0, -1, 0, 1, 2.0, 2.55],
    [0, 0.42, 0.85, 1, 0.85, 0.42, 0]
  );
  const zIndex = useTransform(delta, (d) =>
    Math.round(30 - Math.abs(d) * 8)
  );
  const pointerEvents = useTransform(delta, (d) =>
    Math.abs(d) > 2.2 ? "none" : "auto"
  );

  const visual = ORB_VISUALS[item.id] ?? ORB_VISUALS.linkedin;

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`Roll ${item.label} (${item.handle}) to top`}
      aria-pressed={isActive}
      style={{
        left: "50%",
        top: 0,
        width: orbSize,
        height: orbSize,
        marginLeft: -orbSize / 2,
        marginTop: -orbSize / 2,
        x,
        y,
        scale,
        opacity,
        zIndex,
        pointerEvents,
      }}
      className="group absolute rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 touch-manipulation select-none"
    >
      {/* Active Top Glow Halo */}
      {isActive && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-full bg-amber-300/18 blur-md"
        />
      )}

      {/* Medallion Surface */}
      <span
        className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-br ${visual.gradient} transition-all duration-300 ${
          isActive
            ? `border-2 border-amber-300 ${visual.ringGlow}`
            : "border border-white/20 shadow-[0_10px_24px_rgba(0,0,0,0.45)] group-hover:border-amber-200/70"
        }`}
      >
        {/* Subtle Inner Crescent Horizon Highlight (Ref-inspired medallion feel) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-3 inset-x-1 h-1/2 rounded-full blur-[1px] ${visual.accent}`}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-3 h-2.5 w-2.5 rounded-full bg-white/35"
        />

        <WheelSocialIcon
          platform={item.platform}
          className={`relative z-10 transition-transform duration-300 ${
            isActive
              ? "h-7 w-7 sm:h-8 sm:w-8 text-[#F7F5F0] scale-105"
              : "h-6 w-6 text-[#ECE9E2]/85 group-hover:scale-110"
          }`}
        />
      </span>
    </motion.button>
  );
}

export function SocialWheelCarousel() {
  const prefersReduced = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState(780);
  const [activeIdx, setActiveIdx] = useState(0);

  const virtualIdxRef = useRef(0);
  const wheelPos = useMotionValue(0);
  const suppressClickRef = useRef(false);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number;
    startX: number;
    startWheel: number;
    didDrag: boolean;
  }>({
    active: false,
    pointerId: -1,
    startX: 0,
    startWheel: 0,
    didDrag: false,
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      const nextW = Math.round(el.getBoundingClientRect().width);
      if (nextW > 0) setStageWidth(nextW);
    };

    updateWidth();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const animateWheelTo = (targetVirtual: number) => {
    virtualIdxRef.current = targetVirtual;
    const normalized = ((targetVirtual % TOTAL) + TOTAL) % TOTAL;
    setActiveIdx(normalized);

    animate(
      wheelPos,
      targetVirtual,
      prefersReduced
        ? { duration: 0.08 }
        : { type: "spring", stiffness: 210, damping: 24, mass: 0.85 }
    );
  };

  const rotateTo = (nextRawIdx: number) => {
    if (suppressClickRef.current) return;
    const currentNorm = ((virtualIdxRef.current % TOTAL) + TOTAL) % TOTAL;
    let delta = (((nextRawIdx - currentNorm) % TOTAL) + TOTAL) % TOTAL;
    if (delta > TOTAL / 2) delta -= TOTAL;
    animateWheelTo(virtualIdxRef.current + delta);
  };

  const stepPrev = () => animateWheelTo(virtualIdxRef.current - 1);
  const stepNext = () => animateWheelTo(virtualIdxRef.current + 1);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startWheel: wheelPos.get(),
      didDrag: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st.active || st.pointerId !== e.pointerId) return;
    const dx = e.clientX - st.startX;
    if (!st.didDrag && Math.abs(dx) > 10) {
      st.didDrag = true;
    }
    if (st.didDrag) {
      const pxPerStep = stageWidth < 430 ? 95 : 155;
      wheelPos.set(st.startWheel - dx / pxPerStep);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = dragStateRef.current;
    if (!st.active || st.pointerId !== e.pointerId) return;
    st.active = false;
    if (st.didDrag) {
      suppressClickRef.current = true;
      setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);
      const snapped = Math.round(wheelPos.get());
      animateWheelTo(snapped);
    }
  };

  const geometry = getWheelGeometry(stageWidth);
  const activeItem = SOCIAL_LINKS[activeIdx];
  const circleCx = geometry.width / 2;
  const circleCy = geometry.apexY + geometry.radius;

  return (
    <div
      aria-label="Circular Social Media Wheel Carousel"
      className="mt-12 mx-auto max-w-4xl"
    >
      <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#2A050A]/95 via-[#1C0306]/98 to-[#130204] shadow-[0_24px_70px_rgba(12,2,4,0.55)]">
        {/* Top Clipped Big-Wheel Arc Stage */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              stepPrev();
            } else if (e.key === "ArrowRight") {
              e.preventDefault();
              stepNext();
            }
          }}
          tabIndex={0}
          role="region"
          aria-roledescription="circular wheel carousel"
          aria-label="Social media accounts wheel. Use left or right arrows, click any medallion, or drag horizontally."
          style={{ height: geometry.stageHeight }}
          className="relative w-full overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60 cursor-grab active:cursor-grabbing select-none"
        >
          {/* Ambient radial aura behind top-center chosen orb */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-44 w-72 rounded-full bg-[#7A121D]/45 blur-3xl"
          />

          {/* Mathematically Aligned Giant Wheel Arc SVG */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            {/* Primary track circle passing directly through every orb center */}
            <circle
              cx={circleCx}
              cy={circleCy}
              r={geometry.radius}
              stroke="rgba(236, 233, 226, 0.16)"
              strokeWidth="1.5"
            />
            {/* Secondary inner accent arc */}
            <circle
              cx={circleCx}
              cy={circleCy}
              r={Math.max(120, geometry.radius - 42)}
              stroke="rgba(252, 211, 77, 0.12)"
              strokeWidth="1"
              strokeDasharray="4 8"
            />
          </svg>

          {/* Side vignette masks so emerging/departing orbs fade gently at stage edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 sm:w-16 bg-gradient-to-r from-[#1A0306] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 sm:w-16 bg-gradient-to-l from-[#1A0306] to-transparent"
          />

          {/* Rolling Social Medallions on the Big Wheel */}
          {SOCIAL_LINKS.map((item, idx) => (
            <WheelOrb
              key={`arc-orb-${item.id}`}
              item={item}
              index={idx}
              wheelPos={wheelPos}
              isActive={idx === activeIdx}
              geometry={geometry}
              onSelect={rotateTo}
            />
          ))}

          {/* Centered Chosen Item Readout Beneath Apex (Mirroring reference center readout) */}
          <div className="pointer-events-none absolute inset-x-4 top-[132px] sm:top-[146px] z-20 flex flex-col items-center text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`label-${activeItem.id}`}
                initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col items-center max-w-[270px] sm:max-w-[330px]"
              >
                <h2 className="font-heading text-lg sm:text-2xl font-bold tracking-tight text-[#F7F5F0]">
                  {activeItem.label}
                </h2>
                <p className="mt-1 font-mono text-xs sm:text-sm font-semibold text-amber-300">
                  {activeItem.handle}
                </p>
                <span className="mt-1.5 font-mono text-xs text-[#E3DFD6]/60 tabular-nums">
                  {activeIdx + 1} / {TOTAL}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Clean Rounded Bottom Detail & Controls Bar (Matching reference footer container) */}
        <div className="relative z-30 mx-3 mb-3 sm:mx-5 sm:mb-5 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 sm:px-6 sm:py-5 backdrop-blur-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {activeItem.tag && (
                  <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-200">
                    {activeItem.tag}
                  </span>
                )}
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#E3DFD6]/55">
                  Click any orb or drag to roll
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#E3DFD6]/85">
                {activeItem.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end shrink-0">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={stepPrev}
                  aria-label="Rotate wheel to previous social account"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F5F0] transition hover:border-amber-300/60 hover:bg-white/15 cursor-pointer touch-manipulation"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1.5 px-1.5">
                  {SOCIAL_LINKS.map((item, idx) => (
                    <button
                      key={`dot-${item.id}`}
                      type="button"
                      onClick={() => rotateTo(idx)}
                      aria-label={`Jump to ${item.label}`}
                      aria-current={idx === activeIdx ? "true" : undefined}
                      className={`h-2 rounded-full transition-all cursor-pointer touch-manipulation ${
                        idx === activeIdx
                          ? "w-6 bg-amber-300"
                          : "w-2 bg-white/25 hover:bg-white/55"
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={stepNext}
                  aria-label="Rotate wheel to next social account"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F7F5F0] transition hover:border-amber-300/60 hover:bg-white/15 cursor-pointer touch-manipulation"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>

              <a
                href={activeItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F7F5F0] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#7A121D] shadow-sm transition hover:bg-amber-200"
              >
                <span>Visit Profile</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
