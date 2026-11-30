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
import { ArrowUpRight } from "lucide-react";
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
  if (stageWidth < 520) {
    return {
      width: stageWidth,
      stageHeight: 332,
      radius: Math.round(Math.max(250, stageWidth * 0.78)),
      angleStepDeg: stageWidth < 360 ? 25 : 27,
      apexY: 54,
      orbSize: 76,
    };
  }
  if (stageWidth < 960) {
    return {
      width: stageWidth,
      stageHeight: 356,
      radius: Math.round(stageWidth * 0.72),
      angleStepDeg: 14.5,
      apexY: 64,
      orbSize: 82,
    };
  }
  return {
    width: stageWidth,
    stageHeight: 378,
    radius: Math.round(stageWidth * 0.78),
    angleStepDeg: 15,
    apexY: 70,
    orbSize: 94,
  };
}

interface WheelOrbProps {
  item: SocialLinkItem;
  index: number;
  wheelPos: MotionValue<number>;
  isActive: boolean;
  geometry: WheelGeometry;
  onSelect: (index: number) => void;
  shouldSuppressClick: () => boolean;
}

function WheelOrb({
  item,
  index,
  wheelPos,
  isActive,
  geometry,
  onSelect,
  shouldSuppressClick,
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
    [0.64, 0.78, 1.06, 0.78, 0.64]
  );
  const opacity = useTransform(
    delta,
    [-2.55, -2.0, -1, 0, 1, 2.0, 2.55],
    [0, 0.68, 0.92, 1, 0.92, 0.68, 0]
  );
  const zIndex = useTransform(delta, (d) =>
    Math.round(30 - Math.abs(d) * 8)
  );
  const pointerEvents = useTransform(delta, (d) =>
    Math.abs(d) > 2.25 ? "none" : "auto"
  );

  return (
    <motion.a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        isActive
          ? `Open ${item.label} (${item.handle}) in new tab`
          : `Roll ${item.label} (${item.handle}) to top`
      }
      title={
        isActive
          ? `Open ${item.label} (${item.handle})`
          : `Roll ${item.label} to top`
      }
      onClick={(e) => {
        if (shouldSuppressClick()) {
          e.preventDefault();
          return;
        }
        if (!isActive) {
          e.preventDefault();
          onSelect(index);
        }
      }}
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
      {/* Clean Architectural Medallion — zero unclipped blur seams */}
      <span
        className={`relative flex h-full w-full items-center justify-center rounded-full transition-all duration-300 ${
          isActive
            ? "border-2 border-amber-300 bg-[#F7F5F0] text-[#7A121D] shadow-[0_18px_46px_rgba(18,2,5,0.48),0_0_28px_rgba(252,211,77,0.22),0_0_0_6px_rgba(252,211,77,0.14)] group-hover:scale-105 group-hover:bg-white"
            : "border border-[#F7F5F0]/35 bg-[#F7F5F0]/12 text-[#F7F5F0] backdrop-blur-md shadow-[0_12px_30px_rgba(18,2,5,0.3)] ring-1 ring-inset ring-white/15 group-hover:border-[#F7F5F0] group-hover:bg-[#F7F5F0] group-hover:text-[#7A121D]"
        }`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-[5px] rounded-full border transition-colors duration-300 ${
            isActive
              ? "border-[#7A121D]/15"
              : "border-white/15 group-hover:border-[#7A121D]/15"
          }`}
        />

        <WheelSocialIcon
          platform={item.platform}
          className={`relative z-10 transition-transform duration-300 ${
            isActive
              ? "h-7 w-7 sm:h-8 sm:w-8"
              : "h-6 w-6 sm:h-7 sm:w-7 group-hover:scale-110"
          }`}
        />

        <span
          aria-hidden="true"
          className={`absolute -top-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-amber-200 bg-[#7A121D] text-amber-200 shadow-sm transition-all duration-200 ${
            isActive
              ? "scale-100 opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              : "scale-75 opacity-0"
          }`}
        >
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </span>
    </motion.a>
  );
}

export function SocialWheelCarousel() {
  const prefersReduced = Boolean(useReducedMotion());
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stageWidth, setStageWidth] = useState(1440);
  const [activeIdx, setActiveIdx] = useState(0);

  const virtualIdxRef = useRef(0);
  const animControlRef = useRef<{ stop: () => void } | null>(null);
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
    animControlRef.current?.stop();
    virtualIdxRef.current = targetVirtual;
    const normalized = ((targetVirtual % TOTAL) + TOTAL) % TOTAL;
    setActiveIdx(normalized);

    animControlRef.current = animate(
      wheelPos,
      targetVirtual,
      prefersReduced
        ? { duration: 0.08 }
        : { type: "spring", stiffness: 205, damping: 24, mass: 0.85 }
    );
  };

  const rotateTo = (nextRawIdx: number) => {
    if (suppressClickRef.current) return;
    const currentNorm = ((virtualIdxRef.current % TOTAL) + TOTAL) % TOTAL;
    let delta = (((nextRawIdx - currentNorm) % TOTAL) + TOTAL) % TOTAL;
    if (delta > TOTAL / 2) delta -= TOTAL;
    animateWheelTo(virtualIdxRef.current + delta);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    animControlRef.current?.stop();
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
      const pxPerStep = stageWidth < 520 ? 95 : 175;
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
      animateWheelTo(Math.round(wheelPos.get()));
    }
  };

  const geometry = getWheelGeometry(stageWidth);
  const activeItem = SOCIAL_LINKS[activeIdx];
  const circleCx = geometry.width / 2;
  const circleCy = geometry.apexY + geometry.radius;

  return (
    <div
      aria-label="Circular Social Media Wheel Carousel"
      className="mt-10 sm:mt-14 w-full"
    >
      {/* Seamless Edge-to-Edge Circular Wheel Canvas (no inner clipping boxes) */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") {
            e.preventDefault();
            animateWheelTo(virtualIdxRef.current - 1);
          } else if (e.key === "ArrowRight") {
            e.preventDefault();
            animateWheelTo(virtualIdxRef.current + 1);
          }
        }}
        tabIndex={0}
        role="region"
        aria-roledescription="circular wheel carousel"
        aria-label="Full-screen circular social media wheel. Click any side icon to roll it to the top, or click the active top icon to open that profile."
        style={{ height: geometry.stageHeight }}
        className="relative w-full overflow-visible focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60 cursor-grab active:cursor-grabbing select-none"
      >
        {/* Full-Bleed Giant Circular Wheel SVG Arcs */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          fill="none"
        >
          <circle
            cx={circleCx}
            cy={circleCy}
            r={geometry.radius}
            stroke="rgba(247, 245, 240, 0.24)"
            strokeWidth="1.5"
          />
          <circle
            cx={circleCx}
            cy={circleCy}
            r={Math.max(140, geometry.radius - 42)}
            stroke="rgba(252, 211, 77, 0.2)"
            strokeWidth="1"
            strokeDasharray="4 9"
          />
        </svg>

        {/* Rolling Persistent Medallions on the Full-Screen Wheel */}
        {SOCIAL_LINKS.map((item, idx) => (
          <WheelOrb
            key={`arc-orb-${item.id}`}
            item={item}
            index={idx}
            wheelPos={wheelPos}
            isActive={idx === activeIdx}
            geometry={geometry}
            onSelect={rotateTo}
            shouldSuppressClick={() => suppressClickRef.current}
          />
        ))}

        {/* Clean Centered Channel Title, Clickable Handle & Description */}
        <div className="pointer-events-none absolute inset-x-4 top-[134px] sm:top-[154px] z-20 flex flex-col items-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`label-${activeItem.id}`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-auto flex flex-col items-center max-w-[250px] sm:max-w-[340px] md:max-w-[380px] px-2"
            >
              {activeItem.tag && (
                <span className="mb-1.5 rounded-full border border-amber-300/35 bg-amber-300/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-200">
                  {activeItem.tag}
                </span>
              )}

              <h2 className="font-heading text-xl sm:text-3xl font-bold tracking-tight text-[#F7F5F0]">
                {activeItem.label}
              </h2>

              <a
                href={activeItem.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center gap-1 font-mono text-xs sm:text-sm font-semibold text-amber-300 underline decoration-amber-300/40 underline-offset-4 transition hover:text-white"
              >
                <span>{activeItem.handle}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#E3DFD6]/85">
                {activeItem.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
