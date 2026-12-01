"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Compass,
  FolderGit2,
  GitBranch,
  Layers,
  Mail,
  Sparkles,
  User,
} from "lucide-react";
import { useMios } from "./SiteLayout";

interface ChapterNode {
  id: string;
  href?: string;
  tag: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  // SVG viewBox 1000x560 target anchor & card placement styles
  lineEnd: { x: number; y: number };
  desktopPosClass: string;
  initialOffset: { x: number; y: number };
}

const CHAPTER_NODES: ChapterNode[] = [
  {
    id: "about",
    href: "/about",
    tag: "01 · Story",
    title: "About & Philosophy",
    desc: "3rd-year engineering, freelancing & ethos.",
    icon: User,
    lineEnd: { x: 165, y: 105 },
    desktopPosClass: "left-0 top-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: 260, y: 165 },
  },
  {
    id: "skills",
    href: "/skills",
    tag: "02 · n8n Tree",
    title: "Interactive Skill Tree",
    desc: "Next.js, React, Python & AI Builder nodes.",
    icon: GitBranch,
    lineEnd: { x: 500, y: 95 },
    desktopPosClass:
      "left-1/2 -translate-x-1/2 top-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: 0, y: 185 },
  },
  {
    id: "projects",
    href: "/projects",
    tag: "03 · Builds",
    title: "Nexora, HireCue & More",
    desc: "Flagship builds + @Aman-2712 GitHub repos.",
    icon: FolderGit2,
    lineEnd: { x: 835, y: 105 },
    desktopPosClass: "right-0 top-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: -260, y: 165 },
  },
  {
    id: "journey",
    href: "/journey",
    tag: "04 · Build Loop",
    title: "Journey & Ownership",
    desc: "8-step build process & interactive milestones.",
    icon: Compass,
    lineEnd: { x: 835, y: 455 },
    desktopPosClass: "right-0 bottom-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: -260, y: -165 },
  },
  {
    id: "contact",
    href: "/contact",
    tag: "05 · Connect",
    title: "Socials & Contact",
    desc: "Instagram tree, channels & message form.",
    icon: Mail,
    lineEnd: { x: 500, y: 465 },
    desktopPosClass:
      "left-1/2 -translate-x-1/2 bottom-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: 0, y: -185 },
  },
  {
    id: "mios",
    tag: "06 · Personal AI",
    title: "Ask MiOs AI",
    desc: "Chat with AI trained on Shaik's full journey.",
    icon: Sparkles,
    lineEnd: { x: 165, y: 455 },
    desktopPosClass: "left-0 bottom-0 w-[265px] lg:w-[285px]",
    initialOffset: { x: 260, y: -165 },
  },
];

export function ChaptersHub() {
  const { openMios, triggerInkNavigate } = useMios();
  const [open, setOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const prefersReduced = useReducedMotion();

  const renderCardContent = (node: ChapterNode, isHovered: boolean) => {
    const Icon = node.icon;
    return (
      <div
        className={`group flex flex-col justify-between rounded-2xl border p-4 sm:p-5 backdrop-blur-md transition-all duration-300 ${
          isHovered
            ? "border-crimson-bright bg-surface -translate-y-1 shadow-[0_18px_40px_rgba(244,247,251,0.12)]"
            : "border-edge bg-surface shadow-sm hover:border-crimson-bright/70"
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
              isHovered
                ? "border-crimson bg-crimson text-brand-ink"
                : "border-edge-strong bg-surface-raised text-crimson-bright"
            }`}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-crimson-bright">
            {node.tag}
          </span>
          <ArrowUpRight className="h-4 w-4 text-muted transition group-hover:text-crimson-bright group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <h3 className="mt-3 font-heading text-base sm:text-lg font-bold text-ink">
          {node.title}
        </h3>
        <p className="mt-1 text-xs leading-relaxed text-muted">
          {node.desc}
        </p>
      </div>
    );
  };

  return (
    <div className="w-full">
      {/* DESKTOP RADIAL MINDMAP HUB (lg+) */}
      <div className="relative mx-auto hidden lg:block h-[560px] w-full max-w-5xl">
        {/* Animated SVG Spokes Radiating from Center (500, 280) */}
        <svg
          viewBox="0 0 1000 560"
          className="pointer-events-none absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          {CHAPTER_NODES.map((node, idx) => {
            const activeSpoke = hoveredId === node.id;
            const pathD = `M 500 280 L ${node.lineEnd.x} ${node.lineEnd.y}`;
            return (
              <g key={`spoke-${node.id}`}>
                {/* Subtle track underlay when open */}
                {open && (
                  <path
                    d={pathD}
                    stroke="var(--border-edge-strong)"
                    strokeWidth="2"
                    strokeDasharray="4 6"
                  />
                )}
                {/* Animated primary spoke line */}
                {open && (
                  <motion.path
                    d={pathD}
                    initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: 1,
                      opacity: activeSpoke ? 1 : 0.78,
                    }}
                    transition={{
                      pathLength: {
                        duration: 0.55,
                        delay: idx * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      opacity: { duration: 0.2 },
                    }}
                    stroke={activeSpoke ? "var(--brand-crimson-bright)" : "var(--brand-crimson)"}
                    strokeWidth={activeSpoke ? 3.2 : 2.2}
                    strokeLinecap="round"
                  />
                )}
                {/* Endpoint terminal ring */}
                {open && (
                  <motion.circle
                    cx={node.lineEnd.x}
                    cy={node.lineEnd.y}
                    r={activeSpoke ? 6 : 4}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3 + idx * 0.05 }}
                    fill={activeSpoke ? "var(--brand-crimson-bright)" : "var(--bg-canvas)"}
                    stroke="var(--brand-crimson-bright)"
                    strokeWidth="2"
                  />
                )}
              </g>
            );
          })}
        </svg>

        {/* Centered Master CHAPTERS Box */}
        <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <motion.button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className={`relative flex h-36 w-56 xl:w-60 flex-col items-center justify-center rounded-2xl border-2 px-4 text-center transition-all duration-300 cursor-pointer ${
              open
                ? "border-crimson bg-crimson text-brand-ink shadow-[0_22px_55px_rgba(244,247,251,0.22)]"
                : "border-edge-strong bg-surface text-ink shadow-[0_18px_45px_rgba(0,0,0,0.48)] hover:bg-crimson hover:text-brand-ink hover:border-crimson"
            }`}
          >
            {/* Outer subtle pulse halo when collapsed */}
            {!open && !prefersReduced && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-3xl border border-crimson-bright/35 animate-ping opacity-40"
              />
            )}

            <span
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                open
                  ? "bg-brand-ink text-crimson"
                  : "bg-crimson/15 text-crimson-bright"
              }`}
            >
              <Layers className="h-5 w-5" />
            </span>
            <span className="mt-2.5 font-heading text-xl font-bold tracking-[0.14em] uppercase">
              Chapters
            </span>
            <span
              className={`mt-1 whitespace-nowrap font-mono text-[9.5px] xl:text-[10px] uppercase tracking-wider ${
                open ? "text-brand-ink/80" : "text-crimson-bright"
              }`}
            >
              {open ? "6 Connected · Click to Fold" : "Click to Expand (6)"}
            </span>
          </motion.button>
        </div>

        {/* 6 Animated Radial Chapter Satellites (1..6) */}
        <AnimatePresence>
          {open &&
            CHAPTER_NODES.map((node, idx) => {
              const isHovered = hoveredId === node.id;
              return (
                <motion.div
                  key={node.id}
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : {
                          opacity: 0,
                          scale: 0.45,
                          x: node.initialOffset.x,
                          y: node.initialOffset.y,
                        }
                  }
                  animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          scale: 0.5,
                          x: node.initialOffset.x,
                          y: node.initialOffset.y,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 240,
                    damping: 22,
                    delay: idx * 0.055,
                  }}
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`absolute z-10 ${node.desktopPosClass}`}
                >
                  {node.href ? (
                    <Link
                      href={node.href}
                      onClick={(e) => triggerInkNavigate(node.href!, e)}
                      className="block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
                    >
                      {renderCardContent(node, isHovered)}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={openMios}
                      className="block w-full text-left rounded-2xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-bright"
                    >
                      {renderCardContent(node, isHovered)}
                    </button>
                  )}
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>

      {/* MOBILE / TABLET CONNECTED HUB VIEW (< lg) */}
      <div className="lg:hidden flex flex-col items-center">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          className={`flex w-full max-w-xs flex-col items-center justify-center rounded-2xl border-2 px-6 py-5 text-center shadow-md transition-all cursor-pointer ${
            open
              ? "border-crimson bg-crimson text-brand-ink"
              : "border-edge-strong bg-surface text-ink"
          }`}
        >
          <Layers className="h-5 w-5" />
          <span className="mt-2 font-heading text-lg font-bold tracking-[0.14em] uppercase">
            Chapters
          </span>
          <span
            className={`mt-1 font-mono text-[10px] uppercase tracking-widest ${
              open ? "text-brand-ink/80" : "text-crimson-bright"
            }`}
          >
            {open ? "6 Connected · Tap to Close" : "Tap to Expand (6)"}
          </span>
        </button>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.3 }}
              className="relative mt-6 w-full max-w-md space-y-3 pl-6 border-l-2 border-crimson/45"
            >
              {CHAPTER_NODES.map((node, idx) => (
                <motion.div
                  key={`mob-${node.id}`}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-6 top-1/2 h-[2px] w-5 bg-crimson/65"
                  />
                  {node.href ? (
                    <Link
                      href={node.href}
                      onClick={(e) => triggerInkNavigate(node.href!, e)}
                      className="block"
                    >
                      {renderCardContent(node, false)}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={openMios}
                      className="block w-full text-left cursor-pointer"
                    >
                      {renderCardContent(node, false)}
                    </button>
                  )}
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
