"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Boxes,
  Code2,
  Cpu,
  Layers,
  Play,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import { useMios } from "./SiteLayout";

interface SkillNode {
  id: string;
  label: string;
  nodeType: string;
  branchId: "build-frameworks" | "ai-systems" | "product-engineering";
  branchTitle: string;
  roleTag: string;
  summary: string;
  context: string;
}

const SKILL_NODES: SkillNode[] = [
  // Branch 1: Programming & Web Stack (Dark Orbit Ring 03 · 5 Pentagon Nodes)
  {
    id: "nextjs",
    label: "Next.js",
    nodeType: "App Router Node",
    branchId: "build-frameworks",
    branchTitle: "Programming & Web Stack",
    roleTag: "Full-Stack React Framework",
    summary:
      "Building multi-page responsive web platforms using App Router, Server/Client components, and API routes.",
    context:
      "Core framework powering my portfolio, MiOs endpoints, and fast web MVPs.",
  },
  {
    id: "reactjs",
    label: "React.js",
    nodeType: "UI Component Node",
    branchId: "build-frameworks",
    branchTitle: "Programming & Web Stack",
    roleTag: "Interactive UI Library",
    summary:
      "Crafting reusable component systems, smooth state flows, and interactive user interfaces.",
    context:
      "Pairs directly with Next.js and TypeScript for product-grade frontend experiences.",
  },
  {
    id: "html-css",
    label: "HTML & CSS",
    nodeType: "Markup & Styling Node",
    branchId: "build-frameworks",
    branchTitle: "Programming & Web Stack",
    roleTag: "Semantic Layout & Design Systems",
    summary:
      "Structuring accessible HTML documents paired with modern CSS, Flexbox/Grid, and Tailwind utilities.",
    context:
      "Ensures typography, spacing, contrast, and responsive breakpoints look sharp across screens.",
  },
  {
    id: "typescript",
    label: "TypeScript",
    nodeType: "Typed Logic Node",
    branchId: "build-frameworks",
    branchTitle: "Programming & Web Stack",
    roleTag: "Type-Safe Frontend & APIs",
    summary:
      "Writing cleaner UI logic, typed data models, and reliable client-server API contracts.",
    context:
      "Keeps interactive apps maintainable as features and workflows scale.",
  },
  {
    id: "python",
    label: "Python",
    nodeType: "Scripting Engine Node",
    branchId: "build-frameworks",
    branchTitle: "Programming & Web Stack",
    roleTag: "Scripting & AI Prototyping",
    summary:
      "Writing clean utility scripts, data helpers, and rapid AI/automation backend prototypes.",
    context:
      "Used for quick automation experiments, prototyping logic, and AI experimentation.",
  },

  // Branch 2: AI Builder & Automation (Dark Orbit Ring 02 · 4 Cardinal Nodes)
  {
    id: "ai-builder",
    label: "AI Builder",
    nodeType: "LLM Builder Node",
    branchId: "ai-systems",
    branchTitle: "AI Builder & Automation",
    roleTag: "AI-Native Product Creation",
    summary:
      "Combining AI models, structured context prompts, and web interfaces to build interactive assistants like MiOs.",
    context:
      "Enables rapid shipping of intelligent features that solve real user problems.",
  },
  {
    id: "n8n-workflows",
    label: "Workflow Automation (n8n)",
    nodeType: "Trigger → Router Node",
    branchId: "ai-systems",
    branchTitle: "AI Builder & Automation",
    roleTag: "Connected API Pipelines",
    summary:
      "Wiring triggers, conditional branches, webhooks, and external actions into visual automated workflows.",
    context:
      "Turns repetitive manual tasks into structured node pipelines.",
  },
  {
    id: "artificial-intelligence",
    label: "Artificial Intelligence",
    nodeType: "Intelligence Node",
    branchId: "ai-systems",
    branchTitle: "AI Builder & Automation",
    roleTag: "Applied AI & AEI Concepts",
    summary:
      "Exploring adaptive student-centric AI tools and practical intelligent experiences.",
    context:
      "Guides long-term Adaptive Educational Intelligence (AEI) ideation at Nexora.",
  },
  {
    id: "prompt-engineering",
    label: "Prompt & Context Design",
    nodeType: "Grounding Node",
    branchId: "ai-systems",
    branchTitle: "AI Builder & Automation",
    roleTag: "Structured AI Guardrails",
    summary:
      "Designing grounded system instructions so AI assistants stay honest, focused, and context-aware.",
    context:
      "Directly shapes how MiOs communicates real portfolio facts without fabrication.",
  },

  // Branch 3: Product & Engineering (Dark Orbit Ring 01 · 4 Diagonal Nodes)
  {
    id: "fullstack-dev",
    label: "Full-Stack Development",
    nodeType: "End-to-End Node",
    branchId: "product-engineering",
    branchTitle: "Product & Architecture",
    roleTag: "UI to Backend Shipping",
    summary:
      "Connecting modern frontend views with REST API routes, validation, and live form/chat backends.",
    context:
      "Bridges design thinking directly into deployable web applications.",
  },
  {
    id: "web-tech",
    label: "Web Technologies",
    nodeType: "Motion & 3D Node",
    branchId: "product-engineering",
    branchTitle: "Product & Architecture",
    roleTag: "Interactive Browser Experiences",
    summary:
      "Integrating Framer Motion, SVG path routing, Three.js canvases, and responsive web interactions.",
    context:
      "Gives digital products memorable character without sacrificing usability.",
  },
  {
    id: "software-arch",
    label: "Software Architecture",
    nodeType: "Module Design Node",
    branchId: "product-engineering",
    branchTitle: "Product & Architecture",
    roleTag: "Clean Modular Codebases",
    summary:
      "Organizing data layers, reusable UI blocks, and separation of concerns for clarity.",
    context:
      "Makes iterative product updates fast when building with teammates.",
  },
  {
    id: "product-prototyping",
    label: "Product Prototyping",
    nodeType: "0→1 Launch Node",
    branchId: "product-engineering",
    branchTitle: "Product & Architecture",
    roleTag: "Idea → Working MVP",
    summary:
      "Turning startup and creative concepts into working prototypes ready for real feedback.",
    context:
      "Applied across Nexora Edu's launch and ongoing experiments.",
  },
];

const BRANCHES: Array<{
  id: SkillNode["branchId"];
  stepCode: string;
  orbitLabel: string;
  orbitRing: 1 | 2 | 3;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "build-frameworks",
    stepCode: "NODE GROUP 01",
    orbitLabel: "Orbit 03 · Perimeter Ring",
    orbitRing: 3,
    title: "Programming & Web Stack",
    subtitle: "Languages & UI frameworks I build with",
    icon: Terminal,
  },
  {
    id: "ai-systems",
    stepCode: "NODE GROUP 02",
    orbitLabel: "Orbit 02 · Middle Ring",
    orbitRing: 2,
    title: "AI Builder & Automation",
    subtitle: "n8n pipelines & AI product nodes",
    icon: Bot,
  },
  {
    id: "product-engineering",
    stepCode: "NODE GROUP 03",
    orbitLabel: "Orbit 01 · Inner Ring",
    orbitRing: 1,
    title: "Product & Architecture",
    subtitle: "Systems from prototype to ship",
    icon: Boxes,
  },
];

// Concentric Orbital Ring geometry (viewBox 920x780, center 460,390)
const SKILL_STAGE_W = 920;
const SKILL_STAGE_H = 780;
const SKILL_CX = 460;
const SKILL_CY = 390;
const SKILL_RING_RADII: Record<1 | 2 | 3, number> = {
  1: 166,
  2: 254,
  3: 348,
};

const SKILL_ORBIT_COORDS: Record<
  string,
  { ring: 1 | 2 | 3; angleDeg: number }
> = {
  // Orbit 01 (r=166, 4 diagonal pillars)
  "fullstack-dev": { ring: 1, angleDeg: -135 },
  "web-tech": { ring: 1, angleDeg: -45 },
  "software-arch": { ring: 1, angleDeg: 45 },
  "product-prototyping": { ring: 1, angleDeg: 135 },
  // Orbit 02 (r=254, 4 cardinal AI systems)
  "ai-builder": { ring: 2, angleDeg: -90 },
  "n8n-workflows": { ring: 2, angleDeg: 0 },
  "artificial-intelligence": { ring: 2, angleDeg: 90 },
  "prompt-engineering": { ring: 2, angleDeg: 180 },
  // Orbit 03 (r=348, 5 regular pentagon core languages)
  nextjs: { ring: 3, angleDeg: -90 },
  reactjs: { ring: 3, angleDeg: -18 },
  typescript: { ring: 3, angleDeg: 54 },
  python: { ring: 3, angleDeg: 126 },
  "html-css": { ring: 3, angleDeg: 198 },
};

function getSkillOrbitPoint(id: string) {
  const cfg = SKILL_ORBIT_COORDS[id] || { ring: 1 as const, angleDeg: 0 };
  const r = SKILL_RING_RADII[cfg.ring];
  const rad = (cfg.angleDeg * Math.PI) / 180;
  return {
    ring: cfg.ring,
    x: SKILL_CX + r * Math.cos(rad),
    y: SKILL_CY + r * Math.sin(rad),
  };
}

export function SkillsTree() {
  const { theme } = useMios();
  const [activeSkillId, setActiveSkillId] = useState<string>("nextjs");
  const prefersReduced = useReducedMotion();
  const isDark = theme === "dark";

  const activeSkill =
    SKILL_NODES.find((s) => s.id === activeSkillId) || SKILL_NODES[0];
  const activeOrbit = SKILL_ORBIT_COORDS[activeSkill.id]?.ring ?? 3;

  return (
    <div className="space-y-8">
      {/* Main Stack Container */}
      <div className="overflow-hidden rounded-3xl border border-edge-strong bg-rich-crimson backdrop-blur-md shadow-xl">
        {/* Top Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-black/85 px-5 py-3.5 sm:px-8 text-band-ink">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-band-cta-bg text-band-cta-ink">
              <Workflow className="h-4 w-4" />
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-band-ink">
              {isDark ? "builder-stack.orbital" : "builder-stack.n8n"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#86EFAC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              {isDark ? "3 ORBITS ACTIVE" : "ACTIVE PIPELINE"}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-band-muted">
            <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1">
              {isDark ? "13 Nodes · 3 Concentric Rings" : "13 Skill Nodes · 3 Branches"}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-md border border-white/25 bg-white/10 px-2.5 py-1 text-band-eyebrow">
              <Play className="h-2.5 w-2.5 fill-current" />
              Node: {activeSkill.label}
            </span>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* DARK THEME: CONCENTRIC ORBITAL RINGS SKILL ARCHITECTURE            */}
        {/* ------------------------------------------------------------------ */}
        {isDark ? (
          <div className="p-5 sm:p-8" data-orbital-layout="skills">
            {/* Orbital Legend Bar */}
            <div className="mb-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {[...BRANCHES]
                .sort((a, b) => a.orbitRing - b.orbitRing)
                .map((b) => {
                  const isRingActive = activeOrbit === b.orbitRing;
                  return (
                    <button
                      key={`legend-${b.id}`}
                      type="button"
                      onClick={() => {
                        const first = SKILL_NODES.find(
                          (n) => n.branchId === b.id
                        );
                        if (first) setActiveSkillId(first.id);
                      }}
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition cursor-pointer ${
                        isRingActive
                          ? "border-[#F4F7FB] bg-[#F4F7FB] text-black font-semibold"
                          : "border-white/15 bg-black/70 text-[#C4CEDB] hover:border-white/40"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isRingActive ? "bg-black" : "bg-[#F4F7FB]/55"
                        }`}
                      />
                      {b.orbitLabel}
                    </button>
                  );
                })}
            </div>

            {/* DESKTOP 3-RING CONCENTRIC ORBITAL STAGE (lg+) */}
            <div className="relative mx-auto hidden lg:block w-full max-w-[920px] aspect-[920/780]">
              <svg
                viewBox={`0 0 ${SKILL_STAGE_W} ${SKILL_STAGE_H}`}
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                aria-hidden="true"
              >
                {/* Ring 03 — Outer Stack Orbit (5 Nodes) */}
                <motion.circle
                  cx={SKILL_CX}
                  cy={SKILL_CY}
                  r={SKILL_RING_RADII[3]}
                  animate={{
                    stroke:
                      activeOrbit === 3
                        ? "rgba(244, 247, 251, 0.58)"
                        : "rgba(244, 247, 251, 0.2)",
                    strokeWidth: activeOrbit === 3 ? 2 : 1.2,
                  }}
                  strokeDasharray="6 6"
                />

                {/* Ring 02 — Middle AI & Automation Orbit (4 Nodes) */}
                <motion.circle
                  cx={SKILL_CX}
                  cy={SKILL_CY}
                  r={SKILL_RING_RADII[2]}
                  animate={{
                    stroke:
                      activeOrbit === 2
                        ? "rgba(244, 247, 251, 0.62)"
                        : "rgba(244, 247, 251, 0.22)",
                    strokeWidth: activeOrbit === 2 ? 2 : 1.2,
                  }}
                />

                {/* Ring 01 — Inner Product & Architecture Orbit (4 Nodes) */}
                <motion.circle
                  cx={SKILL_CX}
                  cy={SKILL_CY}
                  r={SKILL_RING_RADII[1]}
                  animate={{
                    stroke:
                      activeOrbit === 1
                        ? "rgba(244, 247, 251, 0.65)"
                        : "rgba(244, 247, 251, 0.24)",
                    strokeWidth: activeOrbit === 1 ? 2 : 1.2,
                  }}
                  strokeDasharray="4 5"
                />

                {/* Inner Core Orbital Halo */}
                <motion.circle
                  cx={SKILL_CX}
                  cy={SKILL_CY}
                  r={76}
                  stroke="rgba(244, 247, 251, 0.28)"
                  strokeWidth="1"
                  strokeDasharray="3 5"
                  animate={prefersReduced ? undefined : { rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 34, ease: "linear" }}
                  style={{ transformOrigin: `${SKILL_CX}px ${SKILL_CY}px` }}
                />

                {/* Signal Beams from Root Core to All 13 Skill Satellites */}
                {SKILL_NODES.map((node) => {
                  const pt = getSkillOrbitPoint(node.id);
                  const isSelected = activeSkillId === node.id;
                  return (
                    <g key={`skill-ray-${node.id}`}>
                      <line
                        x1={SKILL_CX}
                        y1={SKILL_CY}
                        x2={pt.x}
                        y2={pt.y}
                        stroke={
                          isSelected
                            ? "rgba(244, 247, 251, 0.9)"
                            : "rgba(244, 247, 251, 0.14)"
                        }
                        strokeWidth={isSelected ? 2 : 1}
                      />
                      {isSelected && !prefersReduced && (
                        <motion.line
                          x1={SKILL_CX}
                          y1={SKILL_CY}
                          x2={pt.x}
                          y2={pt.y}
                          stroke="#94A3B8"
                          strokeWidth="2.6"
                          strokeDasharray="6 10"
                          animate={{ strokeDashoffset: [0, -32] }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.0,
                            ease: "linear",
                          }}
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Centered Circular Builder Core */}
              <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
                <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full border-2 border-[#F4F7FB]/40 bg-[#050608] p-3 text-center shadow-[0_0_44px_rgba(244,247,251,0.16)]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F7FB] text-black">
                    <Zap className="h-4 w-4" />
                  </span>
                  <span className="mt-1.5 font-mono text-[8.5px] uppercase tracking-[0.2em] text-[#94A3B8]">
                    Root Core
                  </span>
                  <span className="mt-0.5 font-heading text-xs font-bold leading-tight text-[#F4F7FB]">
                    AI &amp; Stack
                  </span>
                </div>
              </div>

              {/* 13 Orbiting Skill Node Pills on Concentric Rings 01, 02 & 03 */}
              {SKILL_NODES.map((node) => {
                const pt = getSkillOrbitPoint(node.id);
                const leftPct = (pt.x / SKILL_STAGE_W) * 100;
                const topPct = (pt.y / SKILL_STAGE_H) * 100;
                const isSelected = activeSkillId === node.id;

                return (
                  <button
                    key={`orb-skill-${node.id}`}
                    type="button"
                    onMouseEnter={() => setActiveSkillId(node.id)}
                    onClick={() => setActiveSkillId(node.id)}
                    aria-pressed={isSelected}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 w-[166px] flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left backdrop-blur-md transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "z-30 border-[#F4F7FB] bg-[#F4F7FB] text-black scale-105 shadow-[0_0_28px_rgba(244,247,251,0.34)]"
                        : "border-white/16 bg-[#07080B]/94 text-[#F4F7FB] hover:border-[#F4F7FB]/65"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-bold">
                        {node.label}
                      </span>
                      <span
                        className={`block truncate font-mono text-[8.5px] uppercase tracking-wider ${
                          isSelected ? "text-black/70" : "text-[#94A3B8]"
                        }`}
                      >
                        {node.nodeType}
                      </span>
                    </div>
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        isSelected
                          ? "bg-[#16A34A] ring-2 ring-[#16A34A]/30"
                          : "bg-[#F4F7FB]/35"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* MOBILE / TABLET CONCENTRIC ORBITAL SKILL SELECTOR (< lg) */}
            <div className="lg:hidden space-y-6">
              {/* Compact Orbital Core Emblem SVG */}
              <div className="mx-auto relative flex h-44 w-full max-w-[260px] items-center justify-center">
                <svg
                  viewBox="0 0 240 180"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="120"
                    cy="90"
                    r="82"
                    stroke={
                      activeOrbit === 3
                        ? "rgba(244,247,251,0.65)"
                        : "rgba(244,247,251,0.16)"
                    }
                    strokeWidth="1.2"
                    strokeDasharray="4 5"
                  />
                  <circle
                    cx="120"
                    cy="90"
                    r="62"
                    stroke={
                      activeOrbit === 2
                        ? "rgba(244,247,251,0.65)"
                        : "rgba(244,247,251,0.2)"
                    }
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="120"
                    cy="90"
                    r="44"
                    stroke={
                      activeOrbit === 1
                        ? "rgba(244,247,251,0.65)"
                        : "rgba(244,247,251,0.24)"
                    }
                    strokeWidth="1.2"
                    strokeDasharray="3 4"
                  />
                </svg>
                <div className="relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-full border border-[#F4F7FB]/40 bg-[#050608] text-center shadow-[0_0_24px_rgba(244,247,251,0.15)]">
                  <Zap className="h-4 w-4 text-[#F4F7FB]" />
                  <span className="mt-0.5 font-mono text-[8px] uppercase text-[#C4CEDB]">
                    Core
                  </span>
                </div>
              </div>

              {[...BRANCHES]
                .sort((a, b) => a.orbitRing - b.orbitRing)
                .map((branch) => {
                  const nodes = SKILL_NODES.filter(
                    (n) => n.branchId === branch.id
                  );
                  return (
                    <div
                      key={`mob-orb-${branch.id}`}
                      className="space-y-2.5 pl-4 border-l border-white/20"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#F4F7FB]">
                          {branch.orbitLabel}
                        </span>
                        <span className="font-mono text-[9.5px] text-[#94A3B8]">
                          {branch.title}
                        </span>
                      </div>
                      <div className="grid grid-cols-1 min-[420px]:grid-cols-2 gap-2">
                        {nodes.map((node) => {
                          const isSelected = activeSkillId === node.id;
                          return (
                            <button
                              key={`mob-node-${node.id}`}
                              type="button"
                              onClick={() => setActiveSkillId(node.id)}
                              aria-pressed={isSelected}
                              className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition cursor-pointer ${
                                isSelected
                                  ? "border-[#F4F7FB] bg-[#F4F7FB] text-black"
                                  : "border-white/14 bg-[#07080B] text-[#F4F7FB]"
                              }`}
                            >
                              <div className="min-w-0">
                                <span className="block truncate text-xs font-bold">
                                  {node.label}
                                </span>
                                <span
                                  className={`block truncate font-mono text-[9px] uppercase ${
                                    isSelected
                                      ? "text-black/70"
                                      : "text-[#94A3B8]"
                                  }`}
                                >
                                  {node.nodeType}
                                </span>
                              </div>
                              <span
                                className={`ml-2 h-2 w-2 shrink-0 rounded-full ${
                                  isSelected ? "bg-[#16A34A]" : "bg-white/30"
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        ) : (
          /* ------------------------------------------------------------------ */
          /* LIGHT THEME: ORIGINAL N8N WORKFLOW TREE                            */
          /* ------------------------------------------------------------------ */
          <div className="p-6 sm:p-10">
            {/* Trigger Node (Root n8n Entry Node) */}
            <div className="flex flex-col items-center">
              <div className="relative inline-flex items-center gap-3.5 rounded-2xl border-2 border-edge-strong bg-surface px-6 py-3.5 text-ink shadow-lg">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-crimson text-brand-ink">
                  <Zap className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-crimson-bright font-bold">
                    Workflow Trigger · Root Node
                  </p>
                  <p className="font-heading text-base sm:text-lg font-bold">
                    Shaik. Nadeem Ahmed · Builder &amp; AI Stack
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute -bottom-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full border-2 border-black bg-[#F4F7FB]"
                />
              </div>

              <svg
                viewBox="0 0 900 76"
                className="hidden lg:block h-20 w-full max-w-5xl"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M450 4 C450 40, 150 34, 150 72"
                  stroke="rgba(244,247,251,0.22)"
                  strokeWidth="2.5"
                />
                <path
                  d="M450 4 L450 72"
                  stroke="rgba(244,247,251,0.22)"
                  strokeWidth="2.5"
                />
                <path
                  d="M450 4 C450 40, 750 34, 750 72"
                  stroke="rgba(244,247,251,0.22)"
                  strokeWidth="2.5"
                />

                <path
                  d={
                    activeSkill.branchId === "build-frameworks"
                      ? "M450 4 C450 40, 150 34, 150 72"
                      : activeSkill.branchId === "ai-systems"
                        ? "M450 4 L450 72"
                        : "M450 4 C450 40, 750 34, 750 72"
                  }
                  stroke="#F4F7FB"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <motion.path
                  d={
                    activeSkill.branchId === "build-frameworks"
                      ? "M450 4 C450 40, 150 34, 150 72"
                      : activeSkill.branchId === "ai-systems"
                        ? "M450 4 L450 72"
                        : "M450 4 C450 40, 750 34, 750 72"
                  }
                  stroke="#94A3B8"
                  strokeWidth="3"
                  strokeDasharray="6 10"
                  strokeLinecap="round"
                  animate={
                    prefersReduced ? undefined : { strokeDashoffset: [0, -32] }
                  }
                  transition={{
                    repeat: Infinity,
                    duration: 1.1,
                    ease: "linear",
                  }}
                />
              </svg>
            </div>

            <div className="mt-6 lg:mt-0 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {BRANCHES.map((branch) => {
                const Icon = branch.icon;
                const branchActive = activeSkill.branchId === branch.id;
                const nodes = SKILL_NODES.filter(
                  (n) => n.branchId === branch.id
                );

                return (
                  <div
                    key={branch.id}
                    className={`relative rounded-2xl border p-5 transition-all duration-300 ${
                      branchActive
                        ? "border-crimson-bright/70 bg-surface text-ink shadow-xl"
                        : "border-edge bg-surface/92 text-ink"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`hidden lg:block absolute -top-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full border-2 border-black transition-colors ${
                        branchActive ? "bg-[#F4F7FB]" : "bg-[#8E9BAB]"
                      }`}
                    />

                    <div className="flex items-start justify-between gap-2 border-b border-edge pb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            branchActive
                              ? "bg-crimson text-brand-ink"
                              : "bg-surface-raised text-crimson-bright border border-edge"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-crimson-bright">
                            {branch.stepCode}
                          </p>
                          <h3 className="font-heading text-base font-bold text-ink">
                            {branch.title}
                          </h3>
                          <p className="text-xs text-muted">
                            {branch.subtitle}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="relative mt-5 pl-6 space-y-2.5">
                      <div
                        aria-hidden="true"
                        className={`absolute left-2.5 top-1 bottom-3 w-[2px] transition-colors ${
                          branchActive
                            ? "bg-crimson-bright/65"
                            : "bg-edge-strong"
                        }`}
                      />

                      {nodes.map((node) => {
                        const isSelected = activeSkillId === node.id;
                        return (
                          <div
                            key={node.id}
                            className="relative flex items-center"
                          >
                            <span
                              aria-hidden="true"
                              className={`absolute -left-3.5 h-[2px] w-3.5 transition-colors ${
                                isSelected
                                  ? "bg-crimson-bright"
                                  : "bg-edge-strong"
                              }`}
                            />
                            <button
                              type="button"
                              onMouseEnter={() => setActiveSkillId(node.id)}
                              onClick={() => setActiveSkillId(node.id)}
                              aria-pressed={isSelected}
                              className={`relative w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                                isSelected
                                  ? "border-crimson bg-crimson text-brand-ink shadow-md translate-x-1"
                                  : "border-edge bg-surface-raised text-ink hover:border-crimson-bright/65 hover:translate-x-0.5"
                              }`}
                            >
                              <span
                                aria-hidden="true"
                                className={`-ml-5 mr-2 h-2.5 w-2.5 shrink-0 rounded-full border transition-colors ${
                                  isSelected
                                    ? "border-black bg-brand-ink"
                                    : "border-crimson-bright/60 bg-surface"
                                }`}
                              />
                              <div className="min-w-0 flex-1">
                                <span className="block text-sm font-semibold">
                                  {node.label}
                                </span>
                                <span
                                  className={`block font-mono text-[9px] uppercase tracking-wider ${
                                    isSelected
                                      ? "text-brand-ink/75"
                                      : "text-muted"
                                  }`}
                                >
                                  {node.nodeType}
                                </span>
                              </div>
                              <span
                                className={`ml-2 h-2.5 w-2.5 shrink-0 rounded-full ${
                                  isSelected
                                    ? "bg-[#22C55E] ring-2 ring-[#22C55E]/30"
                                    : "bg-crimson/40"
                                }`}
                              />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Live Selected Node Execution Inspector */}
      <motion.div
        key={activeSkill.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="grid grid-cols-1 gap-6 rounded-3xl border border-edge-strong bg-black/90 p-7 sm:p-9 text-band-ink backdrop-blur-md lg:grid-cols-12 shadow-xl"
      >
        <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 pb-5 lg:pb-0 lg:pr-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-band-eyebrow">
              <Sparkles className="h-3 w-3 text-band-eyebrow" />
              {activeSkill.branchTitle} · {activeSkill.nodeType}
            </div>
            <h3 className="mt-4 font-heading text-2xl sm:text-3xl font-bold text-band-ink">
              {activeSkill.label}
            </h3>
            <p className="mt-2 font-mono text-xs text-band-muted">
              {activeSkill.roleTag}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 font-mono text-[11px] text-band-muted/80">
            <Cpu className="h-3.5 w-3.5 text-band-eyebrow" />
            <span>
              {isDark
                ? "Hover or click any orbital node to inspect"
                : "Hover or click any node in the n8n tree to inspect"}
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:pl-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-band-eyebrow">
              <Layers className="h-3.5 w-3.5" />
              Node Responsibility
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-band-muted">
              {activeSkill.summary}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-band-eyebrow">
              <Code2 className="h-3.5 w-3.5" />
              How It Connects
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-band-muted">
              {activeSkill.context}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
