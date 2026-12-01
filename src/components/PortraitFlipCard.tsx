"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useMios } from "./SiteLayout";

export function PortraitFlipCard() {
  const { theme } = useMios();
  const isDark = theme === "dark";
  const [isGhibli, setIsGhibli] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 50, hovered: false });
  const prefersReduced = useReducedMotion();

  const toggleFlip = () => setIsGhibli((prev) => !prev);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      hovered: true,
    });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, hovered: false }))}
      className="relative mx-auto w-full max-w-[420px] group"
    >
      {/* Multi-layered Luminous Rim Glow around the picture */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-5 rounded-[34px] blur-2xl transition-all duration-500 ${
          isDark
            ? "bg-gradient-to-tr from-[#F4F7FB]/22 via-[#94A3B8]/18 to-black opacity-90 group-hover:opacity-100"
            : isGhibli
              ? "bg-gradient-to-tr from-[#9A5B13]/40 via-[#7A121D]/30 to-amber-400/25 opacity-95 group-hover:opacity-100"
              : "bg-gradient-to-tr from-[#7A121D]/40 via-[#9B1C2C]/30 to-[#F7F5F0]/40 opacity-90 group-hover:opacity-100"
        }`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-1 rounded-[27px] blur-md transition-all duration-500 ${
          isDark
            ? "bg-[#F4F7FB]/20 group-hover:bg-[#F4F7FB]/35"
            : isGhibli
              ? "bg-[#9A5B13]/35 group-hover:bg-[#9A5B13]/55"
              : "bg-[#7A121D]/35 group-hover:bg-[#7A121D]/55"
        }`}
      />

      <div className="perspective-1400 relative aspect-[4/5] w-full">
        <motion.button
          type="button"
          onClick={toggleFlip}
          aria-pressed={isGhibli}
          aria-label={
            isGhibli
              ? "Studio Ghibli portrait of Shaik. Nadeem Ahmed. Click to flip back."
              : "Portrait of Shaik. Nadeem Ahmed in burgundy overshirt. Click to flip to Studio Ghibli artwork."
          }
          animate={{ rotateY: isGhibli ? 180 : 0 }}
          transition={
            prefersReduced
              ? { duration: 0.15 }
              : { type: "spring", stiffness: 170, damping: 20 }
          }
          className="preserve-3d relative h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright rounded-[24px]"
        >
          {/* FRONT: Burgundy Red-Shirt Portrait */}
          <div
            className={`backface-hidden absolute inset-0 rounded-[24px] p-[4px] ${
              isDark
                ? "bg-gradient-to-br from-[#F4F7FB]/80 via-[#8E9BAB]/45 to-black shadow-[0_0_55px_rgba(244,247,251,0.2)]"
                : "bg-gradient-to-br from-[#9B1C2C] via-[#7A121D] to-[#1A1414] shadow-[0_0_55px_rgba(122,18,29,0.35)]"
            }`}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[20px] border-2 border-[#F4F7FB]/70 bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nadeem-redshirt.jpg"
                alt="Portrait of Shaik. Nadeem Ahmed in burgundy overshirt"
                className="h-full w-full object-cover object-[50%_38%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: spot.hovered ? 0.65 : 0.2,
                  background: isDark
                    ? `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(244,247,251,0.34), rgba(148,163,184,0.16) 38%, transparent 68%)`
                    : `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(247,245,240,0.34), rgba(122,18,29,0.2) 38%, transparent 68%)`,
                }}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-3 rounded-[14px] border ${
                  isDark
                    ? "border-[#F4F7FB]/50 shadow-[inset_0_0_24px_rgba(244,247,251,0.18)]"
                    : "border-[#F7F5F0]/55 shadow-[inset_0_0_24px_rgba(122,18,29,0.28)]"
                }`}
              />
            </div>
          </div>

          {/* BACK: Studio Ghibli Portrait */}
          <div
            className={`backface-hidden rotate-y-180 absolute inset-0 rounded-[24px] p-[4px] ${
              isDark
                ? "bg-gradient-to-br from-white via-[#94A3B8] to-black shadow-[0_0_55px_rgba(226,232,240,0.28)]"
                : "bg-gradient-to-br from-[#9A5B13] via-[#9B1C2C] to-[#1A1414] shadow-[0_0_55px_rgba(154,91,19,0.42)]"
            }`}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[20px] border-2 border-[#F4F7FB]/70 bg-black">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/nadeem-redshirt-ghibli.jpg"
                alt="Studio Ghibli illustrated portrait of Shaik. Nadeem Ahmed in burgundy overshirt"
                className="h-full w-full object-cover object-[50%_38%]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: spot.hovered ? 0.65 : 0.2,
                  background: isDark
                    ? `radial-gradient(circle at ${100 - spot.x}% ${spot.y}%, rgba(255,255,255,0.32), rgba(203,213,225,0.14) 38%, transparent 68%)`
                    : `radial-gradient(circle at ${100 - spot.x}% ${spot.y}%, rgba(253,230,138,0.34), rgba(154,91,19,0.18) 38%, transparent 68%)`,
                }}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-3 rounded-[14px] border ${
                  isDark
                    ? "border-white/60 shadow-[inset_0_0_24px_rgba(244,247,251,0.2)]"
                    : "border-amber-200/70 shadow-[inset_0_0_24px_rgba(154,91,19,0.28)]"
                }`}
              />
            </div>
          </div>
        </motion.button>
      </div>
    </div>
  );
}
