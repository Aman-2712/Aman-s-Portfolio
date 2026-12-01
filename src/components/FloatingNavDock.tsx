"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  FolderGit2,
  GitBranch,
  Home,
  Mail,
  Moon,
  Sparkles,
  Sun,
  User,
} from "lucide-react";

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
  onToggleTheme,
  onTriggerRoute,
  onToggleMios,
}: {
  miosOpen?: boolean;
  theme?: "dark" | "light";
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
            ? "border-[#F4F7FB]/16 bg-[#06070A]/94"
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

        {onToggleTheme && (
          <>
            <div className="my-0.5 h-px w-6 bg-white/15" aria-hidden="true" />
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
        className={`fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 flex md:hidden items-center gap-0.5 min-[380px]:gap-1 max-w-[calc(100vw-1rem)] rounded-full border p-1.5 shadow-[0_18px_42px_rgba(0,0,0,0.72)] backdrop-blur-xl touch-manipulation ${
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
      </nav>
    </>
  );
}
