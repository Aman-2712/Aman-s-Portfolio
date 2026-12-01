"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { DockNavItem } from "./FloatingNavDock";

export interface ActiveInkTransition {
  item: DockNavItem;
  origin: { x: number; y: number };
  phase: "filling" | "holding" | "revealing";
}

/**
 * Unhurried, Silky Full-Screen Liquid Ink Bleed Curtain (~2.6s total):
 * 1. "filling" (0–1050ms): Liquid ink blooms smoothly outward from the clicked button/icon across the entire viewport.
 * 2. "holding" (1050–1650ms): Calm full-screen color pause while the destination route renders underneath.
 * 3. "revealing" (1650–2600ms): Graceful diagonal wipe (top-right -> bottom-left) unveiling the ready page.
 */
export function LiquidRouteOverlay({
  transition,
  theme = "dark",
}: {
  transition: ActiveInkTransition | null;
  theme?: "dark" | "light";
}) {
  const prefersReduced = useReducedMotion();

  if (!transition || prefersReduced) return null;

  const { item, origin, phase } = transition;
  const isWarmMain = item.palette === "warm-main";
  const mainInk =
    theme === "dark"
      ? isWarmMain
        ? "#091120"
        : "#4E0B15"
      : isWarmMain
        ? "#ECE9E2"
        : "#5C0E16";
  const accentRim =
    theme === "dark"
      ? isWarmMain
        ? "#9B1C2C"
        : "#C7BFB1"
      : isWarmMain
        ? "#7A121D"
        : "#ECE9E2";
  const labelColor =
    theme === "dark"
      ? "#ECE6DB"
      : isWarmMain
        ? "#7A121D"
        : "#F7F5F0";

  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const maxDist = Math.hypot(
    Math.max(origin.x, vw - origin.x),
    Math.max(origin.y, vh - origin.y)
  );
  const fillScale = Math.max(36, Math.ceil((maxDist * 2.45) / 104));

  const getStartShape = () => {
    switch (item.manner) {
      case "diagonal-surge":
        return { scale: 0.14, rotate: -18, borderRadius: "42%" };
      case "lobe-splash":
        return { scale: 0.14, rotate: 0, borderRadius: "35% 65% 55% 45%" };
      case "curtain-flood":
        return { scaleX: 0.14, scaleY: 0.18, borderRadius: "28%" };
      case "arc-sweep":
        return { scale: 0.14, skewX: -12, borderRadius: "50%" };
      default:
        return { scale: 0.14, borderRadius: "50%" };
    }
  };

  const getFilledShape = () => {
    switch (item.manner) {
      case "diagonal-surge":
        return { scale: fillScale, rotate: 10, borderRadius: "16%" };
      case "lobe-splash":
        return { scale: fillScale, rotate: 85, borderRadius: "40%" };
      case "curtain-flood":
        return {
          scaleX: fillScale + 2,
          scaleY: fillScale,
          borderRadius: "10%",
        };
      case "arc-sweep":
        return { scale: fillScale, skewX: 0, borderRadius: "20%" };
      default:
        return { scale: fillScale, borderRadius: "44%" };
    }
  };

  const curtainClip =
    phase === "revealing"
      ? "polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)"
      : "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

  return (
    <motion.div
      key={`${item.id}-${Math.round(origin.x)}-${Math.round(origin.y)}`}
      aria-hidden="true"
      initial={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
      animate={{ clipPath: curtainClip }}
      transition={{ duration: 0.92, ease: [0.45, 0, 0.2, 1] }}
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
    >
      {/* SVG Liquid Ink Turbulence Filter */}
      <svg className="absolute h-0 w-0">
        <defs>
          <filter
            id="route-liquid-ink"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012 0.018"
              numOctaves={3}
              seed={item.id.length * 17}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={32}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Outer Accent Liquid Ink Rim */}
      <motion.div
        initial={getStartShape()}
        animate={getFilledShape()}
        transition={{ duration: 0.94, ease: [0.42, 0, 0.25, 1] }}
        style={{
          left: origin.x - 55,
          top: origin.y - 55,
          width: 110,
          height: 110,
          backgroundColor: accentRim,
          filter: "url(#route-liquid-ink)",
        }}
        className="absolute origin-center"
      />

      {/* Primary Opaque Liquid Ink Wave filling 100% of screen */}
      <motion.div
        initial={getStartShape()}
        animate={getFilledShape()}
        transition={{ duration: 1.0, delay: 0.08, ease: [0.42, 0, 0.25, 1] }}
        style={{
          left: origin.x - 52,
          top: origin.y - 52,
          width: 104,
          height: 104,
          backgroundColor: mainInk,
          filter: "url(#route-liquid-ink)",
        }}
        className="absolute origin-center"
      />

      {/* Centered Route Title shown calmly while page mounts */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: phase === "revealing" ? 0 : 1,
          y: phase === "revealing" ? -12 : 0,
        }}
        transition={{ duration: 0.42, delay: phase === "filling" ? 0.35 : 0 }}
        style={{ color: labelColor }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="font-heading text-4xl sm:text-6xl font-bold tracking-tight">
          {item.label}
        </span>
      </motion.div>
    </motion.div>
  );
}
