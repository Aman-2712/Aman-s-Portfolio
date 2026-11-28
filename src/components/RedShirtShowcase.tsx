"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function RedShirtShowcase() {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -py * 8,
      ry: px * 10,
      gx: (px + 0.5) * 100,
      gy: (py + 0.5) * 100,
      hovered: true,
    });
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={() =>
        setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false })
      }
      className="perspective-1400 relative mx-auto w-full max-w-[440px] group"
    >
      {/* Multi-layered Luminous Halo Glow behind the picture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-5 rounded-[34px] bg-gradient-to-tr from-[#7A121D]/35 via-[#9B1C2C]/25 to-[#9A5B13]/25 blur-2xl opacity-85 transition-opacity duration-500 group-hover:opacity-100"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-[28px] bg-[#7A121D]/30 blur-md transition-all duration-500 group-hover:bg-[#7A121D]/50"
      />

      <motion.div
        animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
        transition={{ type: "spring", stiffness: 180, damping: 20 }}
        className="relative overflow-hidden rounded-[26px] border-2 border-[#7A121D]/45 bg-[#F7F5F0] p-2.5 shadow-[0_0_55px_rgba(122,18,29,0.28)]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-[#1A1414]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/nadeem-portrait.jpg"
            alt="Shaik. Nadeem Ahmed outdoors portrait"
            className="h-full w-full object-cover object-[50%_58%] scale-[1.08]"
          />
          {/* Cursor-tracked specular highlight glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: tilt.hovered ? 0.6 : 0.22,
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(247,245,240,0.32), rgba(122,18,29,0.2) 40%, transparent 70%)`,
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1414]/70 via-transparent to-transparent"
          />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[#F7F5F0]">
            <div>
              <p className="font-heading text-sm font-bold">
                Shaik. Nadeem Ahmed
              </p>
              <p className="font-mono text-[10px] tracking-wider text-[#E3DFD6]/85">
                Builder · Co-founder at Nexora
              </p>
            </div>
            <span className="rounded-full border border-white/25 bg-[#7A121D]/90 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider shadow-sm">
              3rd Yr Eng
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
