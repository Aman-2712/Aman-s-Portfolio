"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { InstagramIcon } from "./BrandIcons";

const IG_ACCOUNTS = SOCIAL_LINKS.filter((s) => s.platform === "Instagram");

export function InstagramTreeButton({
  variant = "light",
  direction = "down",
  align = "auto",
}: {
  variant?: "light" | "dark";
  direction?: "down" | "up";
  align?: "left" | "right" | "auto";
}) {
  const [open, setOpen] = useState(false);
  const [layout, setLayout] = useState<{
    offsetX: number;
    width: number;
    trunkX: number;
  }>({ offsetX: 0, width: 440, trunkX: 22 });
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const handleToggle = () => {
    if (!open && wrapRef.current && typeof window !== "undefined") {
      const rect = wrapRef.current.getBoundingClientRect();
      const vw = window.innerWidth;
      const margin = 14;
      const width = Math.min(440, vw - margin * 2);
      const preferRight =
        align === "right" || (align === "auto" && rect.left > vw / 2);

      const rawLeft = preferRight ? rect.right - width : rect.left;
      const clampedLeft = Math.max(
        margin,
        Math.min(vw - margin - width, rawLeft)
      );
      const offsetX = clampedLeft - rect.left;
      const btnCenterGlobal = rect.left + rect.width / 2;
      const trunkX = Math.max(
        20,
        Math.min(width - 20, btnCenterGlobal - clampedLeft)
      );

      setLayout({ offsetX, width, trunkX });
    }
    setOpen((v) => !v);
  };

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const btnStyle =
    variant === "dark"
      ? open
        ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0]"
        : "border-white/15 bg-white/5 text-[#ECE9E2] hover:border-[#7A121D] hover:bg-[#7A121D]"
      : open
        ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0] shadow-md"
        : "border-[#1A1414]/12 bg-[#F7F5F0] text-[#1A1414] shadow-xs hover:border-[#7A121D] hover:bg-[#7A121D] hover:text-[#F7F5F0]";

  const trunkRatioX = (layout.trunkX / layout.width) * 440;

  return (
    <div ref={wrapRef} className="relative inline-block">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={open}
        aria-label="Instagram accounts tree"
        title="Instagram — Click to expand 3 accounts"
        className={`relative flex h-11 w-11 items-center justify-center rounded-xl border transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A121D] cursor-pointer ${btnStyle}`}
      >
        <InstagramIcon className="h-4 w-4" />
        <span
          aria-hidden="true"
          className={`absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full font-mono text-[9px] font-bold ${
            open
              ? "bg-[#F7F5F0] text-[#7A121D]"
              : "bg-[#7A121D] text-[#F7F5F0]"
          }`}
        >
          3
        </span>
      </button>

      {/* Tree-Shaped Branch Selector (Viewport-Clamped on all screen sizes) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: direction === "up" ? 8 : -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: direction === "up" ? 8 : -8 }}
            transition={{ duration: 0.2 }}
            style={{
              left: `${layout.offsetX}px`,
              width: `${layout.width}px`,
            }}
            className={`absolute z-[60] ${
              direction === "up" ? "bottom-full mb-2" : "top-full mt-2"
            }`}
          >
            <div className="flex flex-col">
              {direction === "down" && (
                <svg
                  viewBox="0 0 440 28"
                  className="h-6 sm:h-7 w-full text-[#7A121D]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d={`M${trunkRatioX} 0 V14`}
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path d="M72 14 H368" stroke="currentColor" strokeWidth="2" />
                  <path
                    d={`M${trunkRatioX} 14 H220`}
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M72 14 V28 M220 14 V28 M368 14 V28"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              )}

              {/* 3 Tree Leaf Cards — full handles visible on mobile & desktop */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-2xl border border-[#7A121D]/30 bg-[#F7F5F0] p-2.5 shadow-[0_18px_50px_rgba(26,20,20,0.28)]">
                {IG_ACCOUNTS.map((acc) => (
                  <a
                    key={acc.id}
                    href={acc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className="group flex sm:flex-col items-center justify-between sm:justify-center gap-2 rounded-xl border border-[#1A1414]/10 bg-[#ECE9E2] px-3 py-2.5 text-left sm:text-center transition hover:border-[#7A121D] hover:bg-[#7A121D] hover:text-[#F7F5F0]"
                  >
                    <div className="flex sm:flex-col items-center gap-2.5 sm:gap-1.5 min-w-0">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F7F5F0] text-[#7A121D] group-hover:bg-white">
                        <InstagramIcon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] font-bold uppercase tracking-wide text-[#1A1414] group-hover:text-[#F7F5F0]">
                          {acc.tag || "Profile"}
                        </span>
                        <span className="block font-mono text-[10px] leading-tight text-[#5A504B] break-all sm:whitespace-nowrap group-hover:text-[#F7F5F0]/90">
                          {acc.handle}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#7A121D] group-hover:text-[#F7F5F0]" />
                  </a>
                ))}
              </div>

              {direction === "up" && (
                <svg
                  viewBox="0 0 440 28"
                  className="h-6 sm:h-7 w-full text-[#7A121D]"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M72 0 V14 M220 0 V14 M368 0 V14"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path d="M72 14 H368" stroke="currentColor" strokeWidth="2" />
                  <path
                    d={`M${trunkRatioX} 14 H220`}
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d={`M${trunkRatioX} 14 V28`}
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
