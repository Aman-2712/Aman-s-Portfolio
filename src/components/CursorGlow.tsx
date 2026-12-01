"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

function isElementOnCrimsonSurface(el: Element | null): boolean | null {
  const surface = el?.closest("section, header, footer");
  if (!surface) return null;
  const cls = surface.className || "";
  return (
    cls.includes("bg-rich-crimson") ||
    cls.includes("bg-deep-oxblood") ||
    cls.includes("bg-footer-band") ||
    cls.includes("#5C0E16") ||
    cls.includes("#3D0912") ||
    cls.includes("#3E080E")
  );
}

/**
 * Responsive pointer & touch-reactive glow styled for Midnight Navy / Warm Stone / Crimson Red.
 */
export function CursorGlow({
  crimsonSurface,
  theme = "dark",
}: {
  crimsonSurface?: boolean;
  theme?: "dark" | "light";
}) {
  const prefersReduced = useReducedMotion();
  const pathname = usePathname();
  const [hoveredSurface, setHoveredSurface] = useState<{
    path: string;
    crimson: boolean;
  } | null>(null);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const rawOpacity = useMotionValue(0);
  const fadeTimerRef = useRef<number | null>(null);

  const smoothX = useSpring(rawX, { stiffness: 920, damping: 32, mass: 0.14 });
  const smoothY = useSpring(rawY, { stiffness: 920, damping: 32, mass: 0.14 });
  const smoothOpacity = useSpring(rawOpacity, { stiffness: 360, damping: 28 });

  const onCrimsonSurface =
    hoveredSurface && hoveredSurface.path === pathname
      ? hoveredSurface.crimson
      : Boolean(crimsonSurface);

  useEffect(() => {
    if (prefersReduced) return;

    const clearFadeTimer = () => {
      if (fadeTimerRef.current !== null) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };

    const syncSurfaceAtPoint = (x: number, y: number, fallbackTarget?: EventTarget | null) => {
      const hitEl =
        typeof document !== "undefined" ? document.elementFromPoint(x, y) : null;
      const crimson = isElementOnCrimsonSurface(
        hitEl ?? (fallbackTarget instanceof Element ? fallbackTarget : null)
      );
      if (crimson === null) return;
      setHoveredSurface((prev) =>
        prev && prev.path === pathname && prev.crimson === crimson
          ? prev
          : { path: pathname, crimson }
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      clearFadeTimer();
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      rawOpacity.set(1);
      syncSurfaceAtPoint(e.clientX, e.clientY, e.target);
    };

    const onPointerLeave = () => {
      clearFadeTimer();
      rawOpacity.set(0);
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      clearFadeTimer();
      rawX.jump(t.clientX);
      rawY.jump(t.clientY);
      rawOpacity.set(1);
      syncSurfaceAtPoint(t.clientX, t.clientY, e.target);
    };

    const onTouchMove = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      clearFadeTimer();
      rawX.set(t.clientX);
      rawY.set(t.clientY);
      rawOpacity.set(1);
      syncSurfaceAtPoint(t.clientX, t.clientY);
    };

    const onTouchEnd = () => {
      clearFadeTimer();
      fadeTimerRef.current = window.setTimeout(() => {
        rawOpacity.set(0);
      }, 160);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      clearFadeTimer();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [rawX, rawY, rawOpacity, pathname, prefersReduced]);

  if (prefersReduced) return null;

  // Pure Black & Cloud glow in Dark View; Classic Crimson / Warm Ivory glow in Light View
  const outerGradient =
    theme === "dark"
      ? "radial-gradient(circle, rgba(244,247,251,0.24) 0%, rgba(203,213,225,0.11) 46%, transparent 75%)"
      : onCrimsonSurface
        ? "radial-gradient(circle, rgba(247,245,240,0.28) 0%, rgba(227,223,214,0.14) 45%, transparent 74%)"
        : "radial-gradient(circle, rgba(122,18,29,0.22) 0%, rgba(155,28,44,0.10) 45%, transparent 74%)";

  const coreGradient =
    theme === "dark"
      ? "radial-gradient(circle, rgba(255,255,255,0.42) 0%, rgba(226,232,240,0.16) 55%, transparent 80%)"
      : onCrimsonSurface
        ? "radial-gradient(circle, rgba(247,245,240,0.44) 0%, rgba(227,223,214,0.18) 55%, transparent 80%)"
        : "radial-gradient(circle, rgba(122,18,29,0.34) 0%, rgba(155,28,44,0.14) 55%, transparent 80%)";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          opacity: smoothOpacity,
          translateX: "-50%",
          translateY: "-50%",
          background: outerGradient,
        }}
        className="absolute left-0 top-0 h-28 w-28 rounded-full blur-sm will-change-transform"
      />

      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          opacity: smoothOpacity,
          translateX: "-50%",
          translateY: "-50%",
          background: coreGradient,
        }}
        className="absolute left-0 top-0 h-7 w-7 rounded-full will-change-transform"
      />
    </div>
  );
}
