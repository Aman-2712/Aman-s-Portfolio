"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  Moon,
  Orbit,
  QrCode,
  Sparkles,
  Sun,
} from "lucide-react";
import { PORTFOLIO_IDENTITY, SOCIAL_LINKS } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon, XIcon } from "./BrandIcons";
import { DARK_GRAPHICS_OPTIONS } from "./DarkGraphicsLayer";
import { InstagramTreeButton } from "./InstagramTreeButton";
import { PortfolioQrModal } from "./PortfolioQrModal";
import { useMios } from "./SiteLayout";

const PRIMARY_SOCIALS = SOCIAL_LINKS.filter((s) => s.platform !== "Instagram");

function PrimarySocialIcon({
  platform,
}: {
  platform: "LinkedIn" | "GitHub" | "Instagram" | "X / Twitter";
}) {
  if (platform === "LinkedIn") return <LinkedInIcon className="h-4 w-4" />;
  if (platform === "GitHub") return <GitHubIcon className="h-4 w-4" />;
  return <XIcon className="h-4 w-4" />;
}

const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/journey", label: "Journey" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const {
    openMios,
    triggerInkNavigate,
    theme,
    graphicsMode,
    toggleTheme,
    cycleGraphicsMode,
  } = useMios();
  const [qrOpen, setQrOpen] = useState(false);

  const activeGfx =
    DARK_GRAPHICS_OPTIONS.find((o) => o.id === graphicsMode) ||
    DARK_GRAPHICS_OPTIONS[0];

  return (
    <footer className="relative overflow-x-clip border-t border-white/12 bg-footer-band pt-16 pb-40 md:pb-14 text-band-ink">
      {/* Top Cloud / Crimson Accent Line */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent to-transparent ${
          theme === "dark" ? "via-white/35" : "via-[#9B1C2C]"
        }`}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
        {/* Top 3-Column Architectural Grid */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 lg:grid-cols-12">
          {/* Column 1: Identity & Direct Action */}
          <div className="lg:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-band-ink">
              <span className="h-2 w-2 rounded-full bg-[#22C55E] animate-pulse" />
              OPEN TO COLLABORATIONS &amp; FREELANCE BUILDS
            </div>

            <div>
              <p className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-band-ink">
                SHAIK. NADEEM AHMED
              </p>
              <p className="mt-2 font-mono text-xs tracking-wider text-band-eyebrow">
                &ldquo;Engineering ideas. Building possibilities.&rdquo;
              </p>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-band-muted">
              Third-year engineering student, Co-founder &amp; Product Builder at{" "}
              <span className="text-band-ink font-medium">Nexora</span>, creator
              of <span className="text-band-ink font-medium">HireCue</span>, and
              founder of{" "}
              <span className="text-band-ink font-medium">THE AURA CLUB</span>.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/contact"
                onClick={(e) => triggerInkNavigate("/contact", e)}
                className="inline-flex items-center gap-2 rounded-full bg-band-cta-bg px-5 py-2.5 text-xs font-semibold text-band-cta-ink transition hover:bg-white"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>

              <button
                type="button"
                onClick={openMios}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-xs font-semibold text-band-ink transition hover:border-white/45 hover:bg-white/10 cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-band-eyebrow" />
                Ask MiOs AI
              </button>

              <button
                type="button"
                onClick={() => setQrOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/8 px-4 py-2.5 text-xs font-semibold text-band-eyebrow transition hover:border-white/50 hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <QrCode className="h-3.5 w-3.5" />
                Business Card QR
              </button>

              {theme === "dark" && (
                <button
                  type="button"
                  onClick={cycleGraphicsMode}
                  aria-label={`Cycle Graphics Mode (Current: ${activeGfx.label})`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2.5 font-mono text-[11px] font-semibold text-band-ink transition hover:border-white/50 hover:bg-white/12 cursor-pointer"
                >
                  <Orbit className="h-3.5 w-3.5 text-band-eyebrow" />
                  FX: {activeGfx.shortLabel}
                </button>
              )}

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === "dark"
                    ? "Switch to Warm Light Theme"
                    : "Switch to Pure Black Dark Theme"
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2.5 font-mono text-[11px] font-semibold text-band-muted transition hover:border-white/45 hover:text-white cursor-pointer"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-band-ink" />
                    Light View
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-amber-200" />
                    Dark View
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Column 2: Explore & Ventures */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-band-eyebrow">
                Navigation
              </p>
              <nav
                aria-label="Footer Navigation"
                className="mt-4 flex flex-col gap-2.5 text-sm text-band-muted"
              >
                {FOOTER_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={(e) => triggerInkNavigate(item.href, e)}
                    className="w-fit transition hover:text-white hover:translate-x-0.5"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-band-eyebrow">
                Building Now
              </p>
              <ul className="mt-4 flex flex-col gap-2.5 text-sm text-band-muted">
                <li>
                  <a
                    href="https://nexoraedu.co.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    Nexora Edu <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
                <li>
                  <Link
                    href="/projects"
                    onClick={(e) => triggerInkNavigate("/projects", e)}
                    className="hover:text-white"
                  >
                    HireCue AI
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects"
                    onClick={(e) => triggerInkNavigate("/projects", e)}
                    className="hover:text-white"
                  >
                    THE AURA CLUB
                  </Link>
                </li>
                <li>
                  <a
                    href="https://github.com/Aman-2712"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white"
                  >
                    @Aman-2712 <ArrowUpRight className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Social Channels & Direct Contact */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-6">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-band-eyebrow">
                Online Channels
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {PRIMARY_SOCIALS.map((item) => (
                  <a
                    key={`footer-${item.id}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${item.label} (${item.handle})`}
                    aria-label={`${item.label} — ${item.handle}`}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-band-ink transition hover:border-white hover:bg-crimson hover:text-brand-ink"
                  >
                    <PrimarySocialIcon platform={item.platform} />
                  </a>
                ))}
                <InstagramTreeButton
                  variant="dark"
                  direction="up"
                  align="right"
                />
              </div>
            </div>

            <a
              href={`mailto:${PORTFOLIO_IDENTITY.email}`}
              className="group flex items-center gap-2.5 rounded-xl border border-white/12 bg-white/5 px-3.5 py-2.5 font-mono text-xs text-band-muted transition hover:border-white/30 hover:text-white"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-band-eyebrow" />
              <span className="truncate">{PORTFOLIO_IDENTITY.email}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Back-to-Top Row */}
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between font-mono text-[11px] text-muted">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© 2026 Shaik. Nadeem Ahmed. All rights reserved.</span>
            <span className="hidden sm:inline opacity-40">•</span>
            <span>{PORTFOLIO_IDENTITY.footerSignature}</span>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="inline-flex w-fit self-end sm:self-auto items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-[11px] text-band-ink transition hover:border-white/40 hover:bg-white/10 cursor-pointer"
          >
            <ArrowUp className="h-3 w-3" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>

      <PortfolioQrModal open={qrOpen} onClose={() => setQrOpen(false)} />
    </footer>
  );
}
