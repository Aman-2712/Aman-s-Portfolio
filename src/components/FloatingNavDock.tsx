"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  Compass,
  FolderGit2,
  GitBranch,
  Home,
  Mail,
  Moon,
  Orbit,
  Sparkles,
  Sun,
  User,
} from "lucide-react";
import {
  DARK_GRAPHICS_OPTIONS,
  DarkGraphicsMode,
} from "./DarkGraphicsLayer";

export type DockPalette = "warm-main" | "crimson-main";
export type InkManner =
  | "radial-bloom"
  | "diagonal-surge"
  | "lobe-splash"
  | "curtain-flood"
  | "arc-sweep"
  | "ripple-burst";

export interface DockNavItem {
  id: string;
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  palette: DockPalette;
  manner: InkManner;
}

export const FLOATING_NAV_ITEMS: DockNavItem[] = [
  {
    id: "home",
    label: "Home",
    href: "/",
    icon: Home,
    palette: "warm-main",
    manner: "radial-bloom",
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    icon: User,
    palette: "crimson-main",
    manner: "diagonal-surge",
  },
  {
    id: "skills",
    label: "Skills",
    href: "/skills",
    icon: GitBranch,
    palette: "warm-main",
    manner: "lobe-splash",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects",
    icon: FolderGit2,
    palette: "crimson-main",
    manner: "curtain-flood",
  },
  {
    id: "journey",
    label: "Journey",
    href: "/journey",
    icon: Compass,
    palette: "warm-main",
    manner: "arc-sweep",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    icon: Mail,
    palette: "crimson-main",
    manner: "ripple-burst",
  },
];

export function FloatingNavDock({
  miosOpen = false,
  theme = "dark",
  graphicsMode = "constellation",
  onSelectGraphicsMode,
  onCycleGraphicsMode,
  onToggleTheme,
  onTriggerRoute,
  onToggleMios,
}: {
  miosOpen?: boolean;
  theme?: "dark" | "light";
  graphicsMode?: DarkGraphicsMode;
  onSelectGraphicsMode?: (mode: DarkGraphicsMode) => void;
  onCycleGraphicsMode?: () => void;
  onToggleTheme?: () => void;
  onTriggerRoute: (
    item: DockNavItem,
    origin: { x: number; y: number }
  ) => void;
  onToggleMios: () => void;
}) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const isDark = theme === "dark";
  const [gfxOpen, setGfxOpen] = useState(false);
  const gfxMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!gfxOpen) return;
    const onDown = (e: MouseEvent) => {
      if (
        gfxMenuRef.current &&
        !gfxMenuRef.current.contains(e.target as Node)
      ) {
        setGfxOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGfxOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [gfxOpen]);

  const activeGfxOption =
    DARK_GRAPHICS_OPTIONS.find((o) => o.id === graphicsMode) ||
    DARK_GRAPHICS_OPTIONS[0];

  const handleClick = (
    e: React.MouseEvent<HTMLButtonElement>,
    item: DockNavItem
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();
    onTriggerRoute(item, {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <>
      {/* Desktop Floating Left Capsule Dock (Pure Black & Cloud in Dark / Velvet Pill in Light) */}
      <nav
        aria-label="Floating Left Icon Navigation"
        className={`fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-1.5 lg:gap-2 max-h-[calc(100dvh-3.5rem)] rounded-full border px-2 py-2.5 shadow-[0_22px_55px_rgba(0,0,0,0.68)] backdrop-blur-xl ${
          isDark
            ? "border-[#F4F7FB]/16 bg-[#06070A]/92"
            : "border-white/15 bg-[#1B1314]/92"
        }`}
      >
        {/* Top MiOs AI Toggle Circle */}
        <button
          type="button"
          onClick={onToggleMios}
          aria-expanded={miosOpen}
          aria-pressed={miosOpen}
          aria-label={miosOpen ? "Close MiOs AI" : "Open MiOs AI"}
          title={miosOpen ? "Close MiOs AI" : "Ask MiOs AI"}
          className={`group relative flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full shadow-inner transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FB] ${
            miosOpen
              ? isDark
                ? "bg-[#F4F7FB] text-black ring-2 ring-[#F4F7FB]/40"
                : "bg-amber-300 text-[#1B1314] ring-2 ring-amber-200/70"
              : isDark
                ? "bg-[#141820] text-[#F4F7FB] hover:bg-[#F4F7FB] hover:text-black"
                : "bg-gradient-to-b from-[#2A181A] to-[#1A1011] text-[#F7F5F0] hover:from-[#7A121D] hover:to-[#580B13]"
          }`}
        >
          <Sparkles className="h-4 w-4 transition-transform group-hover:scale-110" />
          <span
            className={`pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] font-semibold opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 ${
              isDark
                ? "border-white/20 bg-black text-[#F4F7FB]"
                : "border-white/20 bg-[#1B1314] text-[#F7F5F0]"
            }`}
          >
            {miosOpen ? "Close MiOs AI" : "MiOs AI"}
          </span>
        </button>

        <div className="my-0.5 h-px w-6 bg-white/15" aria-hidden="true" />

        {/* Route Icons */}
        {FLOATING_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          const isWarmMain = item.palette === "warm-main";

          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => handleClick(e, item)}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              title={item.label}
              className="group relative flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FB]"
            >
              {active && (
                <motion.span
                  layoutId="floating-dock-active-circle"
                  transition={
                    prefersReduced
                      ? { duration: 0.1 }
                      : { type: "spring", stiffness: 360, damping: 28 }
                  }
                  className={`absolute inset-0 rounded-full ${
                    isDark
                      ? "bg-[#F4F7FB] shadow-[0_0_20px_rgba(244,247,251,0.34)] ring-2 ring-[#F4F7FB]/35"
                      : isWarmMain
                        ? "bg-[#ECE9E2] shadow-[0_0_16px_rgba(236,233,226,0.28)] ring-2 ring-[#7A121D]/45"
                        : "bg-[#7A121D] shadow-[0_0_18px_rgba(122,18,29,0.6)] ring-2 ring-[#ECE9E2]/65"
                  }`}
                />
              )}

              <Icon
                className={`relative z-10 h-[18px] w-[18px] transition-all duration-200 ${
                  active
                    ? isDark
                      ? "text-black scale-105"
                      : isWarmMain
                        ? "text-[#7A121D] scale-105"
                        : "text-[#F7F5F0] scale-105"
                    : "text-[#C4CEDB]/75 group-hover:text-white group-hover:scale-105"
                }`}
              />

              {/* Hover Label Tooltip */}
              <span
                className={`pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] font-semibold opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 ${
                  isDark
                    ? "border-white/20 bg-black text-[#F4F7FB]"
                    : isWarmMain
                      ? "border-[#7A121D]/35 bg-[#ECE9E2] text-[#7A121D]"
                      : "border-white/20 bg-[#7A121D] text-[#F7F5F0]"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}

        {/* Graphical Mode Selector (Active in Pure Black & Cloud Dark Mode) */}
        {isDark && onSelectGraphicsMode && (
          <>
            <div className="my-0.5 h-px w-6 bg-white/15" aria-hidden="true" />
            <div ref={gfxMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setGfxOpen((prev) => !prev)}
                aria-expanded={gfxOpen}
                aria-label={`Graphical Mode: ${activeGfxOption.label}`}
                title={`Graphics: ${activeGfxOption.label}`}
                className={`group relative flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FB] ${
                  gfxOpen
                    ? "bg-[#F4F7FB] text-black"
                    : "text-[#C4CEDB]/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Orbit className="h-4 w-4" />
                {!gfxOpen && (
                  <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border border-white/20 bg-black px-3 py-1 font-mono text-[11px] font-semibold text-[#F4F7FB] opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100">
                    FX: {activeGfxOption.label}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {gfxOpen && (
                  <motion.div
                    initial={{ opacity: 0, x: -8, scale: 0.96 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -6, scale: 0.96 }}
                    transition={{ duration: 0.18 }}
                    role="menu"
                    aria-label="Select Dark Graphical Mode"
                    className="absolute left-full bottom-0 ml-3 w-60 rounded-2xl border border-white/20 bg-[#07080C]/95 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.85)] backdrop-blur-xl"
                  >
                    <p className="px-2.5 pt-1 pb-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#8E9BAB]">
                      Dark Graphics Mode
                    </p>
                    <div className="space-y-1">
                      {DARK_GRAPHICS_OPTIONS.map((opt) => {
                        const selected = opt.id === graphicsMode;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            role="menuitemradio"
                            aria-checked={selected}
                            onClick={() => {
                              onSelectGraphicsMode(opt.id);
                              setGfxOpen(false);
                            }}
                            className={`flex w-full items-start justify-between gap-2 rounded-xl px-2.5 py-2 text-left transition cursor-pointer ${
                              selected
                                ? "bg-[#F4F7FB] text-black"
                                : "text-[#F4F7FB] hover:bg-white/10"
                            }`}
                          >
                            <div>
                              <span className="block font-mono text-[11px] font-bold">
                                {opt.label}
                              </span>
                              <span
                                className={`block text-[10px] leading-snug ${
                                  selected ? "text-black/75" : "text-[#8E9BAB]"
                                }`}
                              >
                                {opt.desc}
                              </span>
                            </div>
                            {selected && (
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </>
        )}

        {onToggleTheme && (
          <>
            {!isDark && (
              <div className="my-0.5 h-px w-6 bg-white/15" aria-hidden="true" />
            )}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isDark
                  ? "Switch to Warm Light Theme"
                  : "Switch to Pure Black Dark Theme"
              }
              title={isDark ? "Switch to Light View" : "Switch to Dark View"}
              className="group relative flex h-9 w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full text-[#C4CEDB]/85 transition hover:bg-white/10 hover:text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F7FB]"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-[#F4F7FB]" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
              <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border border-white/20 bg-black px-3 py-1 font-mono text-[11px] font-semibold text-[#F4F7FB] opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100">
                {isDark ? "Light View" : "Dark View"}
              </span>
            </button>
          </>
        )}
      </nav>

      {/* Mobile Bottom Floating Capsule Dock */}
      <nav
        aria-label="Mobile Floating Icon Navigation"
        className={`fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 flex md:hidden items-center gap-0.5 min-[380px]:gap-1 max-w-[calc(100vw-0.75rem)] rounded-full border p-1.5 shadow-[0_18px_42px_rgba(0,0,0,0.72)] backdrop-blur-xl touch-manipulation ${
          isDark
            ? "border-[#F4F7FB]/16 bg-[#06070A]/94"
            : "border-white/15 bg-[#1B1314]/94"
        }`}
      >
        <button
          type="button"
          onClick={onToggleMios}
          aria-expanded={miosOpen}
          aria-pressed={miosOpen}
          aria-label={miosOpen ? "Close MiOs AI" : "Open MiOs AI"}
          className={`relative flex h-9 w-9 min-[380px]:h-10 min-[380px]:w-10 items-center justify-center rounded-full transition cursor-pointer ${
            miosOpen
              ? isDark
                ? "bg-[#F4F7FB] text-black"
                : "bg-amber-300 text-[#1B1314]"
              : isDark
                ? "bg-white/10 text-[#F4F7FB] hover:bg-[#F4F7FB] hover:text-black"
                : "bg-white/10 text-amber-200 hover:bg-[#7A121D] hover:text-white"
          }`}
        >
          <Sparkles className="h-[17px] w-[17px]" />
        </button>

        <div className="mx-0.5 h-5 w-px bg-white/15" aria-hidden="true" />

        {FLOATING_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);
          const isWarmMain = item.palette === "warm-main";

          return (
            <button
              key={`mob-${item.id}`}
              type="button"
              onClick={(e) => handleClick(e, item)}
              aria-current={active ? "page" : undefined}
              aria-label={item.label}
              className="relative flex h-9 w-9 min-[380px]:h-10 min-[380px]:w-10 items-center justify-center rounded-full transition cursor-pointer"
            >
              {active && (
                <motion.span
                  layoutId="floating-dock-mobile-circle"
                  transition={
                    prefersReduced
                      ? { duration: 0.1 }
                      : { type: "spring", stiffness: 360, damping: 28 }
                  }
                  className={`absolute inset-0 rounded-full ${
                    isDark
                      ? "bg-[#F4F7FB] shadow-sm"
                      : isWarmMain
                        ? "bg-[#ECE9E2] shadow-sm"
                        : "bg-[#7A121D] ring-1 ring-[#ECE9E2]/70 shadow-sm"
                  }`}
                />
              )}
              <Icon
                className={`relative z-10 h-[17px] w-[17px] transition-colors ${
                  active
                    ? isDark
                      ? "text-black"
                      : isWarmMain
                        ? "text-[#7A121D]"
                        : "text-[#F7F5F0]"
                    : "text-[#C4CEDB]/80"
                }`}
              />
            </button>
          );
        })}

        {isDark && onCycleGraphicsMode && (
          <>
            <div className="mx-0.5 h-5 w-px bg-white/15" aria-hidden="true" />
            <button
              type="button"
              onClick={onCycleGraphicsMode}
              aria-label={`Cycle Graphics Mode (${activeGfxOption.label})`}
              title={`Graphics: ${activeGfxOption.label}`}
              className="relative flex h-9 w-9 min-[380px]:h-10 min-[380px]:w-10 items-center justify-center rounded-full bg-white/8 text-[#F4F7FB] transition hover:bg-[#F4F7FB] hover:text-black cursor-pointer"
            >
              <Orbit className="h-[17px] w-[17px]" />
            </button>
          </>
        )}
      </nav>
    </>
  );
}
