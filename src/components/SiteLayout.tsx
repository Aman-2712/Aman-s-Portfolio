"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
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
import { DARK_SMOKE_TIMING } from "./DarkRouteTransitions";

export type ThemeMode = "dark" | "light";

interface MiosContextValue {
  miosOpen: boolean;
  theme: ThemeMode;
  toggleTheme: () => void;
  openMios: () => void;
  triggerInkNavigate: (
    href: string,
    e?: React.MouseEvent<HTMLElement>
  ) => void;
}

const MiosContext = createContext<MiosContextValue>({
  miosOpen: false,
  theme: "dark",
  toggleTheme: () => {},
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

const THEME_STORAGE_KEY = "portfolio-theme";
const THEME_EVENT_NAME = "portfolio-theme-change";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT_NAME, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT_NAME, callback);
  };
}

function getThemeSnapshot(): ThemeMode {
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "light"
      ? "light"
      : "dark";
  } catch {
    return "dark";
  }
}

function getThemeServerSnapshot(): ThemeMode {
  return "dark";
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [miosOpen, setMiosOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const [inkTransition, setInkTransition] =
    useState<ActiveInkTransition | null>(null);
  const timersRef = useRef<number[]>([]);
  const transitionSeqRef = useRef(0);
  const router = useRouter();
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const crimsonMain = isCrimsonMainRoute(pathname);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#000000" : "#ECE9E2");
    }
  }, [theme]);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(THEME_EVENT_NAME));
  };

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      FLOATING_NAV_ITEMS.forEach((nav) => {
        if (nav.href !== pathname) {
          router.prefetch(nav.href);
        }
      });
    }, 250);
    return () => window.clearTimeout(timer);
  }, [pathname, router]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const handleDockRoute = (
    item: DockNavItem,
    origin: { x: number; y: number }
  ) => {
    clearTimers();
    setMiosOpen(false);

    if (prefersReduced) {
      if (pathname !== item.href) {
        router.push(item.href);
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      return;
    }

    transitionSeqRef.current += 1;
    const seqKey = transitionSeqRef.current;

    const swapAt = theme === "dark" ? DARK_SMOKE_TIMING.swapAt : 1050;
    const revealAt = theme === "dark" ? DARK_SMOKE_TIMING.revealAt : 1650;
    const doneAt = theme === "dark" ? DARK_SMOKE_TIMING.doneAt : 2600;

    setInkTransition({ key: seqKey, item, origin, phase: "filling" });

    const holdTimer = window.setTimeout(() => {
      setInkTransition((prev) =>
        prev && prev.key === seqKey ? { ...prev, phase: "holding" } : prev
      );
      if (pathname !== item.href) {
        router.push(item.href);
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }, swapAt);

    const revealTimer = window.setTimeout(() => {
      setInkTransition((prev) =>
        prev && prev.key === seqKey ? { ...prev, phase: "revealing" } : prev
      );
    }, revealAt);

    const doneTimer = window.setTimeout(() => {
      setInkTransition((prev) => (prev && prev.key === seqKey ? null : prev));
    }, doneAt);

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
    if (e && (e.clientX > 0 || e.clientY > 0)) {
      origin = { x: e.clientX, y: e.clientY };
    } else if (e?.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      origin = {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }

    handleDockRoute(targetItem, origin);
  };

  return (
    <MotionConfig reducedMotion="user">
      <MiosContext.Provider
        value={{
          miosOpen,
          theme,
          toggleTheme,
          openMios: () => setMiosOpen((prev) => !prev),
          triggerInkNavigate,
        }}
      >
        <div
          className={`relative min-h-[100dvh] w-full flex flex-col transition-colors duration-300 ${
            theme === "light" && crimsonMain
              ? "bg-rich-crimson text-[#F7F5F0]"
              : "bg-canvas text-ink"
          }`}
        >
          <CursorGlow crimsonSurface={crimsonMain} theme={theme} />

          <Navbar
            miosOpen={miosOpen}
            theme={theme}
            onToggleTheme={toggleTheme}
            onToggleMios={() => setMiosOpen((prev) => !prev)}
            onNavigate={(href, e) => triggerInkNavigate(href, e)}
          />

          <FloatingNavDock
            miosOpen={miosOpen}
            theme={theme}
            onToggleTheme={toggleTheme}
            onTriggerRoute={handleDockRoute}
            onToggleMios={() => setMiosOpen((prev) => !prev)}
          />

          <main className="relative z-10 flex-1 w-full">{children}</main>

          <Footer />

          <MiosAssistant
            open={miosOpen}
            onClose={() => setMiosOpen(false)}
          />

          <LiquidRouteOverlay transition={inkTransition} theme={theme} />
        </div>
      </MiosContext.Provider>
    </MotionConfig>
  );
}
