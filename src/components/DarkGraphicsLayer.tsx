"use client";

import { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

export type DarkGraphicsMode = "constellation" | "nebula" | "radar" | "minimal";

export interface DarkGraphicsOption {
  id: DarkGraphicsMode;
  label: string;
  shortLabel: string;
  desc: string;
}

export const DARK_GRAPHICS_OPTIONS: DarkGraphicsOption[] = [
  {
    id: "constellation",
    label: "Cloud Lattice",
    shortLabel: "Lattice",
    desc: "Interactive cloud starfield & silver tether lines",
  },
  {
    id: "nebula",
    label: "Nebula Mist",
    shortLabel: "Nebula",
    desc: "Volumetric silver cloud ribbons drifting on pure black",
  },
  {
    id: "radar",
    label: "Orbital Matrix",
    shortLabel: "Orbital",
    desc: "Precision orbital rings & tactical cloud sweep",
  },
  {
    id: "minimal",
    label: "Pure OLED",
    shortLabel: "Pure OLED",
    desc: "Zero-motion pure black architectural canvas",
  },
];

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

function ConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const pointer = { x: -9999, y: -9999, active: false };

    const updateSize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();

    const nodeCount = width < 640 ? 38 : width < 1024 ? 58 : 78;
    const nodes: StarNode[] = Array.from({ length: nodeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.34,
      vy: (Math.random() - 0.5) * 0.34,
      radius: 1.1 + Math.random() * 1.9,
      alpha: 0.32 + Math.random() * 0.55,
    }));

    const onPointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      pointer.x = touch.clientX;
      pointer.y = touch.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("resize", updateSize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);

    const maxLinkDist = width < 640 ? 120 : 148;
    const maxPointerDist = 185;

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 28 && dist < maxPointerDist) {
            const pull = (1 - dist / maxPointerDist) * 0.012;
            n.vx += (dx / dist) * pull;
            n.vy += (dy / dist) * pull;
          }
        }

        // Clamp drift velocity smoothly
        const speed = Math.hypot(n.vx, n.vy);
        if (speed > 0.72) {
          n.vx = (n.vx / speed) * 0.72;
          n.vy = (n.vy / speed) * 0.72;
        }

        n.x += n.vx;
        n.y += n.vy;

        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;
      }

      // Draw crisp Cloud-silver constellation links
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        if (pointer.active) {
          const pDist = Math.hypot(pointer.x - a.x, pointer.y - a.y);
          if (pDist < maxPointerDist) {
            const pOpacity = (1 - pDist / maxPointerDist) * 0.34;
            ctx.strokeStyle = `rgba(244, 247, 251, ${pOpacity.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxLinkDist) {
            const opacity = (1 - dist / maxLinkDist) * 0.22;
            ctx.strokeStyle = `rgba(212, 222, 234, ${opacity.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw luminous Cloud star nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = `rgba(244, 247, 251, ${n.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", updateSize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full opacity-90"
    />
  );
}

function NebulaMistLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden"
    >
      <motion.div
        animate={{
          x: ["-4%", "5%", "-3%"],
          y: ["-3%", "4%", "-2%"],
          scale: [1, 1.09, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-24 h-[36rem] w-[36rem] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(244,247,251,0.14) 0%, rgba(203,213,225,0.06) 46%, transparent 72%)",
        }}
      />
      <motion.div
        animate={{
          x: ["4%", "-6%", "4%"],
          y: ["3%", "-5%", "3%"],
          scale: [1.06, 0.96, 1.06],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[-8%] h-[34rem] w-[34rem] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(226,232,240,0.12) 0%, rgba(148,163,184,0.05) 50%, transparent 75%)",
        }}
      />
      <motion.div
        animate={{
          x: ["-5%", "6%", "-5%"],
          opacity: [0.35, 0.65, 0.35],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-12%] left-1/4 h-[28rem] w-[42rem] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(241,245,249,0.11) 0%, rgba(148,163,184,0.04) 55%, transparent 78%)",
        }}
      />
    </div>
  );
}

function OrbitalRadarLayer() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden"
    >
      {/* Concentric Cloud Engineering Rings */}
      <div className="relative h-[min(92vw,900px)] w-[min(92vw,900px)]">
        <div className="absolute inset-0 rounded-full border border-white/[0.06]" />
        <div className="absolute inset-[14%] rounded-full border border-dashed border-white/[0.08]" />
        <div className="absolute inset-[29%] rounded-full border border-white/[0.07]" />
        <div className="absolute inset-[44%] rounded-full border border-white/[0.1]" />

        {/* Crosshair Axes */}
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />

        {/* Rotating Radar Sweep Beam */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 rounded-full opacity-55"
          style={{
            background:
              "conic-gradient(from 0deg at 50% 50%, rgba(244,247,251,0.12) 0deg, rgba(244,247,251,0.03) 34deg, transparent 78deg, transparent 360deg)",
          }}
        />

        {/* Orbiting Silver Satellites */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[14%]"
        >
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#F4F7FB] shadow-[0_0_14px_rgba(244,247,251,0.8)]" />
        </motion.div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[29%]"
        >
          <span className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[#C4CEDB] shadow-[0_0_10px_rgba(226,232,240,0.7)]" />
        </motion.div>
      </div>
    </div>
  );
}

/**
 * Fixed full-viewport graphical atmosphere rendered exclusively in Dark View (Pure Black & Cloud).
 */
export function DarkGraphicsLayer({
  theme,
  mode,
}: {
  theme: "dark" | "light";
  mode: DarkGraphicsMode;
}) {
  const prefersReduced = useReducedMotion();

  if (theme !== "dark" || mode === "minimal" || prefersReduced) {
    return null;
  }

  return (
    <div
      data-graphics-mode={mode}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {mode === "constellation" && <ConstellationCanvas />}
      {mode === "nebula" && <NebulaMistLayer />}
      {mode === "radar" && <OrbitalRadarLayer />}
    </div>
  );
}
