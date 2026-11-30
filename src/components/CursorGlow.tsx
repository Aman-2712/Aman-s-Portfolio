"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

function isElementOnDarkSurface(el: Element | null): boolean | null {
  const surface = el?.closest("section, header, footer");
  if (!surface) return null;
  const cls = surface.className || "";
  return (
    cls.includes("#5C0E16") ||
    cls.includes("#3E080E") ||
    cls.includes("#1D0B0E") ||
    cls.includes("#160709") ||
    cls.includes("#1A1414") ||
    cls.includes("bg-rich-crimson") ||
    cls.includes("bg-deep-oxblood") ||
    cls.includes("bg-dark-grid") ||
    cls.includes("bg-dark-dots")
  );
}

/**
 * Responsive pointer & touch-reactive glow that smoothly tracks mouse movement
 * on desktop and live finger movement sensitivity on mobile/tablet touchscreens.
 */
export function CursorGlow({ crimsonSurface }: { crimsonSurface?: boolean }) {
  const prefersReduced = useReducedMotion();
  const pathname = usePathname();
  const [hoveredSurface, setHoveredSurface] = useState<{
    path: string;
    dark: boolean;
  } | null>(null);

  const rawX = useMotionValue(-400);
  const rawY = useMotionValue(-400);
  const rawOpacity = useMotionValue(0);
  const fadeTimerRef = useRef<number | null>(null);

  // Crisp, responsive hand-movement sensitivity without heavy lag
  const smoothX = useSpring(rawX, { stiffness: 920, damping: 32, mass: 0.14 });
  const smoothY = useSpring(rawY, { stiffness: 920, damping: 32, mass: 0.14 });
  const smoothOpacity = useSpring(rawOpacity, { stiffness: 360, damping: 28 });

  const onDarkSurface =
    hoveredSurface && hoveredSurface.path === pathname
      ? hoveredSurface.dark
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
      const dark = isElementOnDarkSurface(
        hitEl ?? (fallbackTarget instanceof Element ? fallbackTarget : null)
      );
      if (dark === null) return;
      setHoveredSurface((prev) =>
        prev && prev.path === pathname && prev.dark === dark
          ? prev
          : { path: pathname, dark }
      );
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return; // Handled smoothly via touch events below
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
      // Snap initial touch coordinates cleanly before spring tracks finger slide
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

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
    >
      {/* Smooth ambient halo tracking hand/mouse sensitivity */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          opacity: smoothOpacity,
          translateX: "-50%",
          translateY: "-50%",
          background: onDarkSurface
            ? "radial-gradient(circle, rgba(247,245,240,0.26) 0%, rgba(236,233,226,0.13) 45%, transparent 74%)"
            : "radial-gradient(circle, rgba(122,18,29,0.24) 0%, rgba(155,28,44,0.11) 45%, transparent 74%)",
        }}
        className="absolute left-0 top-0 h-28 w-28 rounded-full blur-sm will-change-transform"
      />

      {/* Crisp inner focal core */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
          opacity: smoothOpacity,
          translateX: "-50%",
          translateY: "-50%",
          background: onDarkSurface
            ? "radial-gradient(circle, rgba(247,245,240,0.44) 0%, rgba(236,233,226,0.16) 55%, transparent 80%)"
            : "radial-gradient(circle, rgba(122,18,29,0.36) 0%, rgba(155,28,44,0.14) 55%, transparent 80%)",
        }}
        className="absolute left-0 top-0 h-7 w-7 rounded-full will-change-transform"
      />
    </div>
  );
}
