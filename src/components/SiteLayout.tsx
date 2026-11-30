"use client";

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { MiosAssistant } from "./MiosAssistant";
import { CursorGlow } from "./CursorGlow";
import {
  DockNavItem,
  FLOATING_NAV_ITEMS,
  FloatingNavDock,
} from "./FloatingNavDock";
import {
  ActiveInkTransition,
  LiquidRouteOverlay,
} from "./LiquidRouteOverlay";

interface MiosContextValue {
  miosOpen: boolean;
  openMios: () => void;
  triggerInkNavigate: (
    href: string,
    e?: React.MouseEvent<HTMLElement>
  ) => void;
}

const MiosContext = createContext<MiosContextValue>({
  miosOpen: false,
  openMios: () => {},
  triggerInkNavigate: () => {},
});

export function useMios() {
  return useContext(MiosContext);
}

export function isCrimsonMainRoute(pathname: string) {
  return (
    pathname === "/about" ||
    pathname === "/projects" ||
    pathname === "/contact"
  );
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [miosOpen, setMiosOpen] = useState(false);
  const [inkTransition, setInkTransition] =
    useState<ActiveInkTransition | null>(null);
  const timersRef = useRef<number[]>([]);
  const router = useRouter();
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const crimsonMain = isCrimsonMainRoute(pathname);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleDockRoute = (
    item: DockNavItem,
    origin: { x: number; y: number }
  ) => {
    clearTimers();

    if (prefersReduced) {
      if (pathname !== item.href) {
        router.push(item.href);
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      return;
    }

    // Phase 1 (0 -> 1050ms): Unhurried fluid expansion from clicked icon/button
    setInkTransition({ item, origin, phase: "filling" });

    // Phase 2 (1050 -> 1650ms): Hold full-screen color calmly while route loads
    const holdTimer = window.setTimeout(() => {
      setInkTransition((prev) => (prev ? { ...prev, phase: "holding" } : null));
      if (pathname !== item.href) {
        router.push(item.href);
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }, 1050);

    // Phase 3 (1650 -> 2600ms): Silky diagonal wipe reveal
    const revealTimer = window.setTimeout(() => {
      setInkTransition((prev) =>
        prev ? { ...prev, phase: "revealing" } : null
      );
    }, 1650);

    const doneTimer = window.setTimeout(() => {
      setInkTransition(null);
    }, 2600);

    timersRef.current = [holdTimer, revealTimer, doneTimer];
  };

  const triggerInkNavigate = (
    href: string,
    e?: React.MouseEvent<HTMLElement>
  ) => {
    if (e) {
      e.preventDefault();
    }
    const targetItem =
      FLOATING_NAV_ITEMS.find((nav) => nav.href === href) ||
      FLOATING_NAV_ITEMS[0];

    let origin = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    if (e?.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      origin = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    } else if (e) {
      origin = { x: e.clientX, y: e.clientY };
    }

    handleDockRoute(targetItem, origin);
  };

  return (
    <MotionConfig reducedMotion="user">
      <MiosContext.Provider
        value={{
          miosOpen,
          openMios: () => setMiosOpen((prev) => !prev),
          triggerInkNavigate,
        }}
      >
        <div
          className={`relative min-h-[100dvh] w-full flex flex-col transition-colors duration-300 ${
            crimsonMain
              ? "bg-[#5C0E16] text-[#F7F5F0]"
              : "bg-[#ECE9E2] text-[#1A1414]"
          }`}
        >
          <CursorGlow crimsonSurface={crimsonMain} />

          <Navbar
            miosOpen={miosOpen}
            onToggleMios={() => setMiosOpen((prev) => !prev)}
            onNavigate={(href, e) => triggerInkNavigate(href, e)}
          />

          <FloatingNavDock
            miosOpen={miosOpen}
            onTriggerRoute={handleDockRoute}
            onToggleMios={() => setMiosOpen((prev) => !prev)}
          />

          <main className="flex-1 w-full">{children}</main>

          <Footer />

          <MiosAssistant
            open={miosOpen}
            onClose={() => setMiosOpen(false)}
          />

          <LiquidRouteOverlay transition={inkTransition} />
        </div>
      </MiosContext.Provider>
    </MotionConfig>
  );
}
