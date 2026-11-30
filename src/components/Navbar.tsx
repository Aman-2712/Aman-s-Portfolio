"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Sparkles } from "lucide-react";

const ROUTE_META: Record<string, { code: string; label: string }> = {
  "/": { code: "00", label: "Overview" },
  "/about": { code: "01", label: "About & Philosophy" },
  "/skills": { code: "02", label: "Skill Stack" },
  "/projects": { code: "03", label: "Projects & Ventures" },
  "/journey": { code: "04", label: "Journey & Ownership" },
  "/contact": { code: "05", label: "Connect" },
};

export function Navbar({
  miosOpen = false,
  onToggleMios,
  onNavigate,
}: {
  miosOpen?: boolean;
  onToggleMios: () => void;
  onNavigate?: (href: string, e: React.MouseEvent<HTMLElement>) => void;
}) {
  const pathname = usePathname();
  const isCrimsonHeader =
    pathname === "/about" ||
    pathname === "/projects" ||
    pathname === "/contact";
  const currentRoute = ROUTE_META[pathname] || ROUTE_META["/"];

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b backdrop-blur-xl transition-colors duration-300 ${
        isCrimsonHeader
          ? "border-white/15 bg-[#5C0E16]/90 text-[#F7F5F0] bg-rich-crimson"
          : "border-[#1A1414]/12 bg-[#ECE9E2]/90 text-[#1A1414] bg-warm-grid"
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between gap-2 sm:gap-4 px-3 sm:px-8 md:pl-24">
        {/* Left Identity Block (Untruncated across 320px -> 1920px) */}
        <Link
          href="/"
          onClick={(e) => onNavigate?.("/", e)}
          className="group flex min-w-0 items-center gap-2 sm:gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A121D]"
        >
          <span
            className={`flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl font-heading text-xs sm:text-sm font-bold shadow-sm transition-transform group-hover:scale-105 ${
              isCrimsonHeader
                ? "bg-[#ECE9E2] text-[#5C0E16]"
                : "bg-[#7A121D] text-[#F7F5F0]"
            }`}
          >
            SN
          </span>
          <div className="min-w-0">
            <span
              className={`block whitespace-nowrap font-heading text-sm min-[420px]:text-base sm:text-lg font-bold leading-tight tracking-tight ${
                isCrimsonHeader ? "text-[#F7F5F0]" : "text-[#1A1414]"
              }`}
            >
              <span className="min-[360px]:hidden">Nadeem</span>
              <span className="hidden min-[360px]:inline sm:hidden">
                Shaik. Nadeem
              </span>
              <span className="hidden sm:inline">Shaik. Nadeem Ahmed</span>
            </span>
            <span
              className={`hidden sm:block font-mono text-[10px] tracking-[0.14em] uppercase ${
                isCrimsonHeader ? "text-[#E3DFD6]/75" : "text-[#5A504B]"
              }`}
            >
              Builder · Freelancer · Co-founder @ Nexora
            </span>
          </div>
        </Link>

        {/* Center Active Route Pill (Desktop) */}
        <div
          className={`hidden lg:flex items-center gap-2.5 rounded-full border px-4 py-1.5 font-mono text-[11px] tracking-wider ${
            isCrimsonHeader
              ? "border-white/15 bg-[#3E080E]/80 text-[#F7F5F0]"
              : "border-[#1A1414]/10 bg-[#F7F5F0]/90 text-[#1A1414]"
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-pulse" />
          <span className={isCrimsonHeader ? "text-amber-200" : "text-[#7A121D]"}>
            {currentRoute.code}
          </span>
          <span className="opacity-40">/</span>
          <span className="font-semibold">{currentRoute.label}</span>
        </div>

        {/* Right Action Frame (Click-to-toggle MiOs AI + Connect CTA) */}
        <div
          className={`flex shrink-0 items-center gap-1 sm:gap-1.5 rounded-full border p-1 ${
            isCrimsonHeader
              ? "border-white/15 bg-[#3E080E]/75"
              : "border-[#1A1414]/12 bg-[#F7F5F0]/85 shadow-xs"
          }`}
        >
          <button
            type="button"
            onClick={onToggleMios}
            aria-expanded={miosOpen}
            aria-pressed={miosOpen}
            aria-label={miosOpen ? "Close MiOs AI" : "Open MiOs AI"}
            className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold transition cursor-pointer ${
              miosOpen
                ? isCrimsonHeader
                  ? "bg-amber-300 text-[#4A0911] shadow-xs"
                  : "bg-[#7A121D]/14 text-[#7A121D] ring-1 ring-[#7A121D]/30"
                : isCrimsonHeader
                  ? "text-[#F7F5F0] hover:bg-white/10"
                  : "text-[#7A121D] hover:bg-[#7A121D]/10"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden min-[480px]:inline">MiOs AI</span>
            <span className="min-[480px]:hidden">MiOs</span>
          </button>

          <Link
            href="/contact"
            onClick={(e) => onNavigate?.("/contact", e)}
            className={`inline-flex shrink-0 whitespace-nowrap items-center gap-1 rounded-full px-3 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold transition focus:outline-none focus-visible:ring-2 ${
              isCrimsonHeader
                ? "bg-[#ECE9E2] text-[#5C0E16] hover:bg-white focus-visible:ring-white"
                : "bg-[#7A121D] text-[#F7F5F0] hover:bg-[#580B13] focus-visible:ring-[#7A121D]"
            }`}
          >
            <span className="hidden min-[480px]:inline">Let&apos;s Connect</span>
            <span className="min-[480px]:hidden">Connect</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </header>
  );
}
