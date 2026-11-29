"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, GitBranch } from "lucide-react";
import { PORTFOLIO_IDENTITY, SOCIAL_LINKS } from "@/data/portfolio";
import { useMios } from "./SiteLayout";
import { PortraitFlipCard } from "./PortraitFlipCard";
import { RedShirtShowcase } from "./RedShirtShowcase";
import { GitHubIcon, LinkedInIcon, XIcon } from "./BrandIcons";
import { InstagramTreeButton } from "./InstagramTreeButton";
import { ChaptersHub } from "./ChaptersHub";

const PRIMARY_SOCIALS = SOCIAL_LINKS.filter((s) => s.platform !== "Instagram");

function PrimaryBadgeIcon({
  platform,
}: {
  platform: "LinkedIn" | "GitHub" | "Instagram" | "X / Twitter";
}) {
  if (platform === "LinkedIn") return <LinkedInIcon className="h-4 w-4" />;
  if (platform === "GitHub") return <GitHubIcon className="h-4 w-4" />;
  return <XIcon className="h-4 w-4" />;
}

export function HomeView() {
  const { triggerInkNavigate } = useMios();

  return (
    <>
      {/* HERO SECTION — ARCHITECTURAL GRID TEMPLATE */}
      <section className="relative overflow-x-clip bg-[#ECE9E2] pt-10 pb-16 sm:pt-16 sm:pb-24 bg-warm-grid">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#7A121D]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[#7A121D]/6 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1A1414]/12 bg-[#F7F5F0] px-4 py-1.5 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.15em] text-[#433B37] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#15803D] animate-pulse" />
                <span>{PORTFOLIO_IDENTITY.availability}</span>
              </div>

              <p className="mt-6 font-mono text-xs font-semibold tracking-[0.2em] text-[#7A121D]">
                {PORTFOLIO_IDENTITY.heroLabel}
              </p>

              <h1 className="mt-4 font-heading text-[2rem] min-[380px]:text-4xl sm:text-6xl lg:text-[3.9rem] font-bold leading-[1.06] tracking-tight text-[#1A1414]">
                Hey, I&apos;m{" "}
                <span className="text-[#7A121D]">
                  {PORTFOLIO_IDENTITY.fullName}
                </span>
                .
              </h1>

              <p className="mt-4 font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#1A1414]/90">
                {PORTFOLIO_IDENTITY.heroStatement}
              </p>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#5A504B]">
                {PORTFOLIO_IDENTITY.heroParagraph}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/projects"
                  onClick={(e) => triggerInkNavigate("/projects", e)}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#7A121D] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#580B13]"
                >
                  Explore My Work
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/contact"
                  onClick={(e) => triggerInkNavigate("/contact", e)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1A1414]/20 bg-[#F7F5F0] px-6 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#1A1414] transition-all hover:-translate-y-0.5 hover:border-[#7A121D] hover:text-[#7A121D]"
                >
                  Let&apos;s Connect
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2 sm:gap-2.5">
                <span className="w-full min-[380px]:w-auto mr-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A504B]">
                  Socials:
                </span>
                {PRIMARY_SOCIALS.map((item) => (
                  <a
                    key={`hero-${item.id}`}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`${item.label} (${item.handle})`}
                    aria-label={`${item.label} — ${item.handle}`}
                    className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border border-[#1A1414]/12 bg-[#F7F5F0] text-[#1A1414] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7A121D] hover:bg-[#7A121D] hover:text-[#F7F5F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7A121D]"
                  >
                    <PrimaryBadgeIcon platform={item.platform} />
                  </a>
                ))}
                <InstagramTreeButton variant="light" direction="down" />
              </div>
            </motion.div>

            {/* Hero Right: Burgundy Red-Shirt <-> Red-Shirt Ghibli Flip */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <PortraitFlipCard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECOND BAND — PLAIN RICH DARK RED GRADIENT + LIGHT WARM GREY DESIGN */}
      <section className="border-y border-white/10 bg-rich-crimson py-20 sm:py-28 text-[#F7F5F0]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                Identity &amp; Vision
              </p>
              <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#F7F5F0]">
                {PORTFOLIO_IDENTITY.primaryTagline}
              </h2>
              <p className="mt-4 font-heading text-lg font-semibold text-[#ECE9E2]/90">
                {PORTFOLIO_IDENTITY.alternativeTagline}
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#E3DFD6]/85">
                {PORTFOLIO_IDENTITY.currentStatus}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/skills"
                  onClick={(e) => triggerInkNavigate("/skills", e)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#ECE9E2] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#5C0E16] transition hover:bg-white"
                >
                  <GitBranch className="h-3.5 w-3.5" />
                  Explore Skill Tree
                </Link>
                <Link
                  href="/about"
                  onClick={(e) => triggerInkNavigate("/about", e)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#ECE9E2]/35 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] transition hover:border-[#F7F5F0] hover:bg-white/15"
                >
                  Read My Story
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <RedShirtShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* MULTI-PAGE EXPLORATION DIRECTORY — ANIMATED RADIAL CHAPTERS MINDMAP */}
      <section className="bg-[#ECE9E2] py-20 sm:py-28 bg-warm-grid">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="mb-12 flex flex-col items-center text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#7A121D]">
              Navigate Portfolio
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#1A1414]">
              Explore Each Chapter.
            </h2>
            <p className="mt-3 max-w-lg text-sm text-[#5A504B]">
              Click the centered Chapters hub to animate all 6 connected
              branches outward.
            </p>
          </div>

          <ChaptersHub />
        </div>
      </section>
    </>
  );
}
