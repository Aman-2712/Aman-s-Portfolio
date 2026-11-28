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
  // Branch 1: Programming & Web Stack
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

  // Branch 2: AI Builder & Workflow Systems (n8n structure)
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

  // Branch 3: Product & Engineering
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
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "build-frameworks",
    stepCode: "NODE GROUP 01",
    title: "Programming & Web Stack",
    subtitle: "Languages & UI frameworks I build with",
    icon: Terminal,
  },
  {
    id: "ai-systems",
    stepCode: "NODE GROUP 02",
    title: "AI Builder & Automation",
    subtitle: "n8n pipelines & AI product nodes",
    icon: Bot,
  },
  {
    id: "product-engineering",
    stepCode: "NODE GROUP 03",
    title: "Product & Architecture",
    subtitle: "Systems from prototype to ship",
    icon: Boxes,
  },
];

export function SkillsTree() {
  const [activeSkillId, setActiveSkillId] = useState<string>("nextjs");
  const prefersReduced = useReducedMotion();
  const activeSkill =
    SKILL_NODES.find((s) => s.id === activeSkillId) || SKILL_NODES[0];

  return (
    <div className="space-y-8">
      {/* N8N-Style Workflow Graph Canvas with Preserved Tree Connectors & Warm Grey Nodes */}
      <div className="overflow-hidden rounded-3xl border border-[#7A121D]/35 bg-rich-crimson shadow-xl">
        {/* Top n8n Workflow Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-[#3E080E]/90 px-5 py-3.5 sm:px-8 text-[#F7F5F0]">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#ECE9E2] text-[#5C0E16]">
              <Workflow className="h-4 w-4" />
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider text-[#F7F5F0]">
              builder-stack.n8n
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22C55E]/35 bg-[#22C55E]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#86EFAC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E] animate-pulse" />
              ACTIVE PIPELINE
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px] text-[#E3DFD6]/80">
            <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1">
              13 Skill Nodes · 3 Branches
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 rounded-md border border-amber-300/35 bg-amber-400/10 px-2.5 py-1 text-amber-200">
              <Play className="h-2.5 w-2.5 fill-current" />
              Node: {activeSkill.label}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          {/* Trigger Node (Root n8n Entry Node) */}
          <div className="flex flex-col items-center">
            <div className="relative inline-flex items-center gap-3.5 rounded-2xl border-2 border-[#ECE9E2] bg-[#ECE9E2] px-6 py-3.5 text-[#1A1414] shadow-lg">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#7A121D] text-[#F7F5F0]">
                <Zap className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7A121D] font-bold">
                  Workflow Trigger · Root Node
                </p>
                <p className="font-heading text-base sm:text-lg font-bold">
                  Shaik. Nadeem Ahmed · Builder &amp; AI Stack
                </p>
              </div>
              {/* Bottom n8n output connector port */}
              <span
                aria-hidden="true"
                className="hidden lg:block absolute -bottom-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full border-2 border-[#5C0E16] bg-[#F59E0B]"
              />
            </div>

            {/* Desktop n8n Smooth Bezier Workflow Wires + Tree Stem */}
            <svg
              viewBox="0 0 900 76"
              className="hidden lg:block h-20 w-full max-w-5xl"
              fill="none"
              aria-hidden="true"
            >
              {/* Base inactive n8n bezier curves */}
              <path
                d="M450 4 C450 40, 150 34, 150 72"
                stroke="rgba(236,233,226,0.28)"
                strokeWidth="2.5"
              />
              <path
                d="M450 4 L450 72"
                stroke="rgba(236,233,226,0.28)"
                strokeWidth="2.5"
              />
              <path
                d="M450 4 C450 40, 750 34, 750 72"
                stroke="rgba(236,233,226,0.28)"
                strokeWidth="2.5"
              />

              {/* Highlighted active execution wire */}
              <path
                d={
                  activeSkill.branchId === "build-frameworks"
                    ? "M450 4 C450 40, 150 34, 150 72"
                    : activeSkill.branchId === "ai-systems"
                      ? "M450 4 L450 72"
                      : "M450 4 C450 40, 750 34, 750 72"
                }
                stroke="#F7F5F0"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              {/* Pulsing n8n data-packet signal dot */}
              <motion.path
                d={
                  activeSkill.branchId === "build-frameworks"
                    ? "M450 4 C450 40, 150 34, 150 72"
                    : activeSkill.branchId === "ai-systems"
                      ? "M450 4 L450 72"
                      : "M450 4 C450 40, 750 34, 750 72"
                }
                stroke="#F59E0B"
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

          {/* 3 N8N Branch Nodes Preserving Vertical Tree Stem + Twig Decor */}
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
                      ? "border-[#ECE9E2] bg-[#ECE9E2] text-[#1A1414] shadow-xl"
                      : "border-white/25 bg-[#ECE9E2]/92 text-[#1A1414]"
                  }`}
                >
                  {/* Top n8n input handle pin */}
                  <span
                    aria-hidden="true"
                    className={`hidden lg:block absolute -top-2 left-1/2 -translate-x-1/2 h-3.5 w-3.5 rounded-full border-2 border-[#5C0E16] transition-colors ${
                      branchActive ? "bg-[#F59E0B]" : "bg-[#ECE9E2]"
                    }`}
                  />

                  {/* Branch Header Node */}
                  <div className="flex items-start justify-between gap-2 border-b border-[#1A1414]/10 pb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          branchActive
                            ? "bg-[#7A121D] text-[#F7F5F0]"
                            : "bg-[#F7F5F0] text-[#7A121D] border border-[#1A1414]/10"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-mono text-[9px] font-bold uppercase tracking-widest text-[#7A121D]">
                          {branch.stepCode}
                        </p>
                        <h3 className="font-heading text-base font-bold text-[#1A1414]">
                          {branch.title}
                        </h3>
                        <p className="text-xs text-[#5A504B]">
                          {branch.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Preserved Vertical Tree Stem + Horizontal Twigs + n8n Node Pills */}
                  <div className="relative mt-5 pl-6 space-y-2.5">
                    <div
                      aria-hidden="true"
                      className={`absolute left-2.5 top-1 bottom-3 w-[2px] transition-colors ${
                        branchActive ? "bg-[#7A121D]/55" : "bg-[#1A1414]/15"
                      }`}
                    />

                    {nodes.map((node) => {
                      const isSelected = activeSkillId === node.id;
                      return (
                        <div key={node.id} className="relative flex items-center">
                          {/* Horizontal tree twig */}
                          <span
                            aria-hidden="true"
                            className={`absolute -left-3.5 h-[2px] w-3.5 transition-colors ${
                              isSelected ? "bg-[#7A121D]" : "bg-[#1A1414]/20"
                            }`}
                          />
                          <button
                            type="button"
                            onMouseEnter={() => setActiveSkillId(node.id)}
                            onClick={() => setActiveSkillId(node.id)}
                            aria-pressed={isSelected}
                            className={`relative w-full flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                              isSelected
                                ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0] shadow-md translate-x-1"
                                : "border-[#1A1414]/12 bg-[#F7F5F0] text-[#1A1414] hover:border-[#7A121D]/65 hover:translate-x-0.5"
                            }`}
                          >
                            {/* Left & Right n8n Node Socket Pins */}
                            <span
                              aria-hidden="true"
                              className={`-ml-5 mr-2 h-2.5 w-2.5 shrink-0 rounded-full border transition-colors ${
                                isSelected
                                  ? "border-[#ECE9E2] bg-amber-300"
                                  : "border-[#7A121D]/45 bg-[#ECE9E2]"
                              }`}
                            />
                            <div className="min-w-0 flex-1">
                              <span className="block text-sm font-semibold">
                                {node.label}
                              </span>
                              <span
                                className={`block font-mono text-[9px] uppercase tracking-wider ${
                                  isSelected
                                    ? "text-amber-200/90"
                                    : "text-[#5A504B]/75"
                                }`}
                              >
                                {node.nodeType}
                              </span>
                            </div>
                            <span
                              className={`ml-2 h-2.5 w-2.5 shrink-0 rounded-full ${
                                isSelected
                                  ? "bg-[#22C55E] ring-2 ring-[#22C55E]/30"
                                  : "bg-[#7A121D]/30"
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
      </div>

      {/* Live Selected n8n Node Execution Inspector */}
      <motion.div
        key={activeSkill.id}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="grid grid-cols-1 gap-6 rounded-3xl border border-[#7A121D]/25 bg-[#1D0B0E] p-7 sm:p-9 text-[#F7F5F0] lg:grid-cols-12"
      >
        <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 pb-5 lg:pb-0 lg:pr-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-amber-200">
              <Sparkles className="h-3 w-3 text-amber-300" />
              {activeSkill.branchTitle} · {activeSkill.nodeType}
            </div>
            <h3 className="mt-4 font-heading text-2xl sm:text-3xl font-bold text-[#F7F5F0]">
              {activeSkill.label}
            </h3>
            <p className="mt-2 font-mono text-xs text-[#E3DFD6]/75">
              {activeSkill.roleTag}
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2 font-mono text-[11px] text-[#E3DFD6]/65">
            <Cpu className="h-3.5 w-3.5 text-amber-300" />
            <span>Hover or click any node in the n8n tree to inspect</span>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:pl-2">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
              <Layers className="h-3.5 w-3.5" />
              Node Responsibility
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#E3DFD6]/90">
              {activeSkill.summary}
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-300">
              <Code2 className="h-3.5 w-3.5" />
              How It Connects
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#E3DFD6]/90">
              {activeSkill.context}
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
