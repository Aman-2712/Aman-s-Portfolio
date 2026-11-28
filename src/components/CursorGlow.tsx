"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Small, palette-pure cursor glow strictly limited to Rich Dark Red (#7A121D / #9B1C2C)
 * on Warm Grey sections and Light Warm Grey (#F7F5F0 / #ECE9E2) on Dark Red sections.
 */
export function CursorGlow({ crimsonSurface }: { crimsonSurface?: boolean }) {
  const prefersReduced = useReducedMotion();
  const pathname = usePathname();
  const [hoveredSurface, setHoveredSurface] = useState<{
    path: string;
    dark: boolean;
  } | null>(null);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const smoothX = useSpring(mouseX, { stiffness: 750, damping: 38, mass: 0.18 });
  const smoothY = useSpring(mouseY, { stiffness: 750, damping: 38, mass: 0.18 });

  const onDarkSurface =
    hoveredSurface && hoveredSurface.path === pathname
      ? hoveredSurface.dark
      : Boolean(crimsonSurface);

  useEffect(() => {
    if (prefersReduced) return;

    const onMove = (e: PointerEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const surface = target?.closest("section, header, footer");
      if (surface) {
        const cls = surface.className || "";
        const isDarkSection =
          cls.includes("#5C0E16") ||
          cls.includes("#3E080E") ||
          cls.includes("#1D0B0E") ||
          cls.includes("#1A1414") ||
          cls.includes("bg-rich-crimson") ||
          cls.includes("bg-deep-oxblood") ||
          cls.includes("bg-dark-grid") ||
          cls.includes("bg-dark-dots");
        setHoveredSurface((prev) =>
          prev && prev.path === pathname && prev.dark === isDarkSection
            ? prev
            : { path: pathname, dark: isDarkSection }
        );
      }
    };

    const onLeave = () => {
      mouseX.set(-400);
      mouseY.set(-400);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [mouseX, mouseY, pathname, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* Compact outer gradient glow: Light Warm Grey on dark red, Rich Dark Red on warm grey */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          background: onDarkSurface
            ? "radial-gradient(circle, rgba(247,245,240,0.24) 0%, rgba(236,233,226,0.12) 45%, transparent 74%)"
            : "radial-gradient(circle, rgba(122,18,29,0.22) 0%, rgba(155,28,44,0.10) 45%, transparent 74%)",
        }}
        className="absolute left-0 top-0 h-24 w-24 rounded-full blur-sm will-change-transform"
      />

      {/* Tiny crisp inner core locked directly on cursor */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
          background: onDarkSurface
            ? "radial-gradient(circle, rgba(247,245,240,0.42) 0%, rgba(236,233,226,0.16) 55%, transparent 80%)"
            : "radial-gradient(circle, rgba(122,18,29,0.34) 0%, rgba(155,28,44,0.14) 55%, transparent 80%)",
        }}
        className="absolute left-0 top-0 h-6 w-6 rounded-full will-change-transform"
      />
    </div>
  );
}
