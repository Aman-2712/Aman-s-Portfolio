"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Compass,
  FolderGit2,
  GitBranch,
  Home,
  Mail,
  Sparkles,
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
    // Light Warm Grey top section
    palette: "warm-main",
    manner: "radial-bloom",
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    icon: User,
    // Rich Dark Red top section
    palette: "crimson-main",
    manner: "diagonal-surge",
  },
  {
    id: "skills",
    label: "Skills",
    href: "/skills",
    icon: GitBranch,
    // Light Warm Grey top section
    palette: "warm-main",
    manner: "lobe-splash",
  },
  {
    id: "projects",
    label: "Projects",
    href: "/projects",
    icon: FolderGit2,
    // Rich Dark Red top section
    palette: "crimson-main",
    manner: "curtain-flood",
  },
  {
    id: "journey",
    label: "Journey",
    href: "/journey",
    icon: Compass,
    // Light Warm Grey top section
    palette: "warm-main",
    manner: "arc-sweep",
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    icon: Mail,
    // Rich Dark Red top section
    palette: "crimson-main",
    manner: "ripple-burst",
  },
];

export function FloatingNavDock({
  onTriggerRoute,
  onOpenMios,
}: {
  onTriggerRoute: (
    item: DockNavItem,
    origin: { x: number; y: number }
  ) => void;
  onOpenMios: () => void;
}) {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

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
      {/* Desktop Sleek Dark Capsule Pill with Sliding Active Circle */}
      <nav
        aria-label="Floating Left Icon Navigation"
        className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-1.5 lg:gap-2 max-h-[calc(100dvh-5.5rem)] rounded-full border border-white/10 bg-[#231D1D]/95 px-2 py-2 lg:py-2.5 shadow-[0_22px_55px_rgba(26,20,20,0.34)] backdrop-blur-xl"
      >
        {/* Top Emblem Circle (triggers MiOs AI — matching uploaded pill top star circle) */}
        <button
          type="button"
          onClick={onOpenMios}
          aria-label="Open MiOs AI"
          title="Ask MiOs AI"
          className="group relative flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full bg-gradient-to-b from-[#4B4141] to-[#2D2525] text-[#F7F5F0] shadow-inner transition hover:from-[#7A121D] hover:to-[#580B13] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F5F0]"
        >
          <Sparkles className="h-4 w-4 transition-transform group-hover:scale-110" />
          <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border border-[#7A121D]/30 bg-[#1A1414] px-3 py-1 font-mono text-[11px] font-semibold text-[#F7F5F0] opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100">
            MiOs AI
          </span>
        </button>

        <div className="my-0.5 h-px w-6 bg-white/10" aria-hidden="true" />

        {/* Route Icons with Sliding Active Circle */}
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
              className="group relative flex h-10 w-10 lg:h-11 lg:w-11 items-center justify-center rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F5F0]"
            >
              {/* Sliding Active Circular Indicator */}
              {active && (
                <motion.span
                  layoutId="floating-dock-active-circle"
                  transition={
                    prefersReduced
                      ? { duration: 0.1 }
                      : { type: "spring", stiffness: 360, damping: 28 }
                  }
                  className={`absolute inset-0 rounded-full shadow-md ${
                    isWarmMain
                      ? "bg-[#F7F5F0] ring-2 ring-[#7A121D]/40"
                      : "bg-[#7A121D] ring-2 ring-[#ECE9E2]/60"
                  }`}
                />
              )}

              <Icon
                className={`relative z-10 h-[18px] w-[18px] transition-colors duration-200 ${
                  active
                    ? isWarmMain
                      ? "text-[#7A121D]"
                      : "text-[#F7F5F0]"
                    : "text-[#A39893] group-hover:text-[#F7F5F0]"
                }`}
              />

              {/* Hover Label Tooltip */}
              <span
                className={`pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] font-semibold opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0.5 ${
                  isWarmMain
                    ? "border-[#7A121D]/30 bg-[#F7F5F0] text-[#7A121D]"
                    : "border-white/20 bg-[#7A121D] text-[#F7F5F0]"
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Mobile Floating Dark Capsule Dock with Sliding Active Circle */}
      <nav
        aria-label="Mobile Floating Icon Navigation"
        className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-40 flex md:hidden items-center gap-1 max-w-[calc(100vw-1.5rem)] rounded-full border border-white/10 bg-[#231D1D]/95 p-1.5 shadow-[0_14px_38px_rgba(26,20,20,0.3)] backdrop-blur-xl touch-manipulation"
      >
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
              className="relative flex h-8 w-8 min-[380px]:h-9 min-[380px]:w-9 items-center justify-center rounded-full cursor-pointer"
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
                    isWarmMain ? "bg-[#F7F5F0]" : "bg-[#7A121D]"
                  }`}
                />
              )}
              <Icon
                className={`relative z-10 h-4 w-4 ${
                  active
                    ? isWarmMain
                      ? "text-[#7A121D]"
                      : "text-[#F7F5F0]"
                    : "text-[#A39893]"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </>
  );
}
