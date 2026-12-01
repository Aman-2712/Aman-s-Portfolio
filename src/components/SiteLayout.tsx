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
  DARK_GRAPHICS_OPTIONS,
  DarkGraphicsLayer,
  DarkGraphicsMode,
} from "./DarkGraphicsLayer";
import {
  DockNavItem,
  FLOATING_NAV_ITEMS,
  FloatingNavDock,
} from "./FloatingNavDock";
import {
  ActiveInkTransition,
  LiquidRouteOverlay,
} from "./LiquidRouteOverlay";

export type ThemeMode = "dark" | "light";

interface MiosContextValue {
  miosOpen: boolean;
  theme: ThemeMode;
  graphicsMode: DarkGraphicsMode;
  toggleTheme: () => void;
  setGraphicsMode: (mode: DarkGraphicsMode) => void;
  cycleGraphicsMode: () => void;
  openMios: () => void;
  triggerInkNavigate: (
    href: string,
    e?: React.MouseEvent<HTMLElement>
  ) => void;
}

const MiosContext = createContext<MiosContextValue>({
  miosOpen: false,
  theme: "dark",
  graphicsMode: "constellation",
  toggleTheme: () => {},
  setGraphicsMode: () => {},
  cycleGraphicsMode: () => {},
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

const GFX_STORAGE_KEY = "portfolio-dark-gfx";
const GFX_EVENT_NAME = "portfolio-dark-gfx-change";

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

function subscribeGraphics(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(GFX_EVENT_NAME, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(GFX_EVENT_NAME, callback);
  };
}

function getGraphicsSnapshot(): DarkGraphicsMode {
  try {
    const val = window.localStorage.getItem(GFX_STORAGE_KEY);
    if (
      val === "constellation" ||
      val === "nebula" ||
      val === "radar" ||
      val === "minimal"
    ) {
      return val;
    }
    return "constellation";
  } catch {
    return "constellation";
  }
}

function getGraphicsServerSnapshot(): DarkGraphicsMode {
  return "constellation";
}

export function SiteLayout({ children }: { children: React.ReactNode }) {
  const [miosOpen, setMiosOpen] = useState(false);
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const graphicsMode = useSyncExternalStore(
    subscribeGraphics,
    getGraphicsSnapshot,
    getGraphicsServerSnapshot
  );
  const [inkTransition, setInkTransition] =
    useState<ActiveInkTransition | null>(null);
  const timersRef = useRef<number[]>([]);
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

  const setGraphicsMode = (next: DarkGraphicsMode) => {
    try {
      window.localStorage.setItem(GFX_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    window.dispatchEvent(new Event(GFX_EVENT_NAME));
  };

  const cycleGraphicsMode = () => {
    const idx = DARK_GRAPHICS_OPTIONS.findIndex((o) => o.id === graphicsMode);
    const next =
      DARK_GRAPHICS_OPTIONS[(idx + 1) % DARK_GRAPHICS_OPTIONS.length].id;
    setGraphicsMode(next);
  };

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

    setInkTransition({ item, origin, phase: "filling" });

    const holdTimer = window.setTimeout(() => {
      setInkTransition((prev) => (prev ? { ...prev, phase: "holding" } : null));
      if (pathname !== item.href) {
        router.push(item.href);
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }, 1050);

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
          theme,
          graphicsMode,
          toggleTheme,
          setGraphicsMode,
          cycleGraphicsMode,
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
          <DarkGraphicsLayer theme={theme} mode={graphicsMode} />

          <CursorGlow crimsonSurface={crimsonMain} theme={theme} />

          <Navbar
            miosOpen={miosOpen}
            theme={theme}
            onToggleMios={() => setMiosOpen((prev) => !prev)}
            onNavigate={(href, e) => triggerInkNavigate(href, e)}
          />

          <FloatingNavDock
            miosOpen={miosOpen}
            theme={theme}
            graphicsMode={graphicsMode}
            onSelectGraphicsMode={setGraphicsMode}
            onCycleGraphicsMode={cycleGraphicsMode}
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
