"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  GitBranch,
  Mail,
  MessageSquare,
  Send,
  Sparkles,
  User as UserIcon,
} from "lucide-react";
import { PORTFOLIO_IDENTITY, SOCIAL_LINKS } from "@/data/portfolio";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "./BrandIcons";
import { InstagramTreeButton } from "./InstagramTreeButton";

const PRIMARY_SOCIALS = SOCIAL_LINKS.filter((s) => s.platform !== "Instagram");

function SocialIcon({
  platform,
  className = "h-5 w-5",
}: {
  platform: "LinkedIn" | "GitHub" | "Instagram" | "X / Twitter";
  className?: string;
}) {
  if (platform === "LinkedIn") return <LinkedInIcon className={className} />;
  if (platform === "GitHub") return <GitHubIcon className={className} />;
  if (platform === "Instagram") return <InstagramIcon className={className} />;
  return <XIcon className={className} />;
}

const INQUIRY_TOPICS = [
  { label: "Startup Collab", defaultSubject: "Startup Collaboration / Idea" },
  { label: "Freelance Project", defaultSubject: "Freelance Product Build" },
  { label: "AI / Next.js Build", defaultSubject: "AI Builder / Next.js Project" },
  { label: "Motivation / Talk", defaultSubject: "Community / Motivational Session" },
  { label: "Just Saying Hi", defaultSubject: "Hello Shaik — Connecting" },
];

const TIMELINES = ["ASAP / Sprint", "This Month", "Just Exploring"] as const;

function TreeBranchNode({
  stepCode,
  label,
  complete,
  active,
  reduced,
  index,
  children,
}: {
  stepCode: string;
  label: string;
  complete: boolean;
  active: boolean;
  reduced: boolean;
  index: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className="relative"
    >
      {/* Curved SVG Twig Connecting Trunk to Branch Leaf */}
      <svg
        viewBox="0 0 44 36"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute -left-[22px] sm:-left-[34px] top-4 h-7 w-7 sm:h-9 sm:w-9"
      >
        <motion.path
          d="M 2 2 C 2 24, 18 28, 42 28"
          stroke={complete || active ? "#7A121D" : "rgba(26,20,20,0.22)"}
          strokeWidth={complete || active ? "2.4" : "1.8"}
          strokeLinecap="round"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.55, delay: 0.08 * index }}
        />
      </svg>

      {/* Junction Bud Circle directly on Vertical Trunk */}
      <span
        aria-hidden="true"
        className={`absolute -left-[26px] sm:-left-[38px] top-3.5 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-all duration-300 ${
          complete
            ? "border-[#15803D] bg-[#15803D] text-white shadow-[0_0_0_4px_rgba(21,128,61,0.14)]"
            : active
              ? "border-[#7A121D] bg-[#7A121D] text-white shadow-[0_0_0_4px_rgba(122,18,29,0.14)]"
              : "border-[#1A1414]/25 bg-[#F7F5F0]"
        }`}
      >
        {complete && <Check className="h-2.5 w-2.5 stroke-[3]" />}
      </span>

      {/* Branch Card */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 transition-all duration-300 ${
          active
            ? "border-[#7A121D]/60 bg-[#F7F5F0] shadow-[0_14px_34px_rgba(122,18,29,0.09)]"
            : complete
              ? "border-[#15803D]/25 bg-[#F7F5F0]/95 shadow-xs"
              : "border-[#1A1414]/12 bg-[#F7F5F0]/90 shadow-xs hover:border-[#7A121D]/35"
        }`}
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7A121D]">
            <span className="rounded bg-[#ECE9E2] px-1.5 py-0.5 text-[#7A121D]">
              {stepCode}
            </span>
            {label}
          </span>
          <span
            className={`font-mono text-[9px] font-semibold uppercase tracking-wider ${
              complete ? "text-[#15803D]" : "text-[#5A504B]/65"
            }`}
          >
            {complete ? "● Connected" : "Awaiting Input"}
          </span>
        </div>
        {children}
      </div>
    </motion.div>
  );
}

export function ContactView() {
  const prefersReduced = Boolean(useReducedMotion());
  const [copied, setCopied] = useState(false);

  const [selectedTopic, setSelectedTopic] = useState(INQUIRY_TOPICS[0].label);
  const [timeline, setTimeline] =
    useState<(typeof TIMELINES)[number]>("This Month");
  const [activeBranch, setActiveBranch] = useState<1 | 2 | 3 | 4>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(INQUIRY_TOPICS[0].defaultSubject);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error" | "unconfigured";
    text: string;
  }>({ type: "idle", text: "" });

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const identityComplete = Boolean(name.trim() && emailValid);
  const briefComplete = Boolean(subject.trim() && message.trim());
  const completedCount =
    1 + 1 + (identityComplete ? 1 : 0) + (briefComplete ? 1 : 0);
  const progressPct = Math.round((completedCount / 4) * 100);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_IDENTITY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: "idle", text: "" });

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus({
        type: "error",
        text: "Please fill in your name, email, subject, and message.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          topic: selectedTopic,
          timeline,
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        code?: string;
      };

      if (res.ok && data.ok) {
        setStatus({
          type: "success",
          text:
            data.message ||
            "Your message has been delivered to Shaik. Nadeem Ahmed.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else if (data.code === "EMAIL_NOT_CONFIGURED") {
        setStatus({
          type: "unconfigured",
          text:
            data.message ||
            "Email relay credentials are not configured on this server yet. Use the direct email button below.",
        });
      } else {
        setStatus({
          type: "error",
          text: data.message || "Unable to send message right now.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while sending message. Please try again or email directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${PORTFOLIO_IDENTITY.email}?subject=${encodeURIComponent(
    subject || "Let's Build Something"
  )}&body=${encodeURIComponent(
    message ? `From: ${name} (${email})\n\n${message}` : ""
  )}`;

  return (
    <>
      {/* Band 1: Online Presence — Plain Rich Dark Red Gradient Background + Light Warm Grey Cards */}
      <section className="relative border-b border-white/10 bg-rich-crimson py-20 sm:py-28 text-[#F7F5F0]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl xl:max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                08 · Online Presence
              </p>
              <h1 className="mt-3 font-heading text-3xl min-[380px]:text-4xl sm:text-5xl font-bold tracking-tight text-[#F7F5F0]">
                Find Me Around{" "}
                <span className="text-[#ECE9E2] underline decoration-amber-300/60 underline-offset-8">
                  The Internet.
                </span>
              </h1>
              <p className="mt-4 text-base text-[#E3DFD6]/85">
                Click any social icon—tap the Instagram icon to branch into my
                Personal, Nexora, and THE SIGMA GRIND profiles.
              </p>
            </div>

            <div
              aria-label="Quick Social Icon Dock"
              className="flex shrink-0 flex-nowrap items-center gap-2 sm:gap-2.5"
            >
              {PRIMARY_SOCIALS.map((item) => (
                <a
                  key={`dock-${item.id}`}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${item.label} (${item.handle})`}
                  aria-label={`${item.label} — ${item.handle}`}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1A1414]/12 bg-[#F7F5F0] text-[#1A1414] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#7A121D] hover:bg-[#7A121D] hover:text-[#F7F5F0]"
                >
                  <SocialIcon platform={item.platform} className="h-4 w-4" />
                </a>
              ))}
              <InstagramTreeButton variant="light" direction="down" align="right" />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SOCIAL_LINKS.map((item, idx) => (
              <motion.a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#1A1414]/10 bg-[#F7F5F0] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#7A121D]/60 hover:shadow-[0_14px_34px_rgba(122,18,29,0.09)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#7A121D]/20 bg-[#ECE9E2] text-[#7A121D] transition-colors group-hover:bg-[#7A121D] group-hover:text-[#F7F5F0]">
                      <SocialIcon platform={item.platform} className="h-5 w-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      {item.tag && (
                        <span className="rounded-full border border-[#7A121D]/25 bg-[#7A121D]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#7A121D]">
                          {item.tag}
                        </span>
                      )}
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1A1414]/10 bg-[#ECE9E2] text-[#5A504B] transition group-hover:border-[#7A121D] group-hover:bg-[#7A121D] group-hover:text-[#F7F5F0]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-5 font-heading text-lg font-bold text-[#1A1414]">
                    {item.label}
                  </h2>
                  <p className="mt-1 font-mono text-xs font-semibold text-[#7A121D]">
                    {item.handle}
                  </p>
                  <p className="mt-3 text-sm text-[#5A504B]">
                    {item.description}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Band 2: Contact Form — Light Warm Grey Background + Rich Dark Red Accents */}
      <section className="relative bg-[#ECE9E2] py-20 sm:py-28 bg-warm-grid">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7A121D]">
                  09 · Contact
                </p>
                <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#1A1414]">
                  Have an Idea?{" "}
                  <span className="text-[#7A121D]">Let&apos;s Build</span>{" "}
                  Something.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#5A504B]">
                  I&apos;m always interested in connecting with people who are
                  passionate about technology, innovation, entrepreneurship, and
                  building meaningful things.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center justify-between rounded-2xl border border-[#1A1414]/12 bg-[#F7F5F0] p-4 shadow-xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="h-4 w-4 shrink-0 text-[#7A121D]" />
                      <a
                        href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                        className="truncate font-mono text-xs sm:text-sm font-medium text-[#1A1414] hover:text-[#7A121D]"
                      >
                        {PORTFOLIO_IDENTITY.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="ml-3 inline-flex items-center gap-1 rounded-full border border-[#1A1414]/12 bg-[#ECE9E2] px-3 py-1.5 font-mono text-[11px] font-medium text-[#433B37] hover:text-[#7A121D] cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#15803D]" /> Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" /> Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    {PRIMARY_SOCIALS.map((s) => (
                      <a
                        key={`contact-${s.id}`}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`${s.label} (${s.handle})`}
                        aria-label={`${s.label} — ${s.handle}`}
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1A1414]/12 bg-[#F7F5F0] text-[#1A1414] transition hover:border-[#7A121D] hover:bg-[#7A121D] hover:text-[#F7F5F0]"
                      >
                        <SocialIcon platform={s.platform} className="h-4 w-4" />
                      </a>
                    ))}
                    <InstagramTreeButton variant="light" direction="down" align="auto" />
                  </div>
                </div>
              </div>

              <div className="mt-10 hidden lg:flex items-center gap-2 rounded-2xl border border-[#1A1414]/10 bg-[#F7F5F0] p-4 font-mono text-xs text-[#433B37]">
                <span className="h-2 w-2 rounded-full bg-[#15803D]" />
                <span>{PORTFOLIO_IDENTITY.availability}</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Animated Inquiry Tree Form"
                className="relative"
              >
                {/* Root Seed Header Node */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-rich-crimson px-5 py-4 text-[#F7F5F0] shadow-md border border-[#7A121D]/40">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECE9E2] text-[#5C0E16]">
                      <GitBranch className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-heading text-sm sm:text-base font-bold leading-tight">
                        Inquiry Flow Tree
                      </p>
                      <p className="truncate font-mono text-[10px] text-[#E3DFD6]/80">
                        Dispatch via Resend → {PORTFOLIO_IDENTITY.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 font-mono text-[10px] font-semibold text-amber-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E] animate-pulse" />
                    <span>{completedCount} / 4 Branches Ready</span>
                  </div>
                </div>

                {/* Vertical Living Trunk & Branching Leaf Nodes */}
                <div className="relative pl-8 sm:pl-12 pt-6 space-y-5">
                  {/* Trunk Track */}
                  <div
                    aria-hidden="true"
                    className="absolute left-[13px] sm:left-[17px] top-0 bottom-7 w-[2px] rounded-full bg-[#1A1414]/15"
                  />

                  {/* Animated Growing Crimson Sap Progress Trunk */}
                  <motion.div
                    aria-hidden="true"
                    initial={false}
                    animate={{ height: `${progressPct}%` }}
                    transition={
                      prefersReduced
                        ? { duration: 0.1 }
                        : { type: "spring", stiffness: 160, damping: 24 }
                    }
                    className="absolute left-[13px] sm:left-[17px] top-0 max-h-[calc(100%-1.75rem)] w-[2.5px] rounded-full bg-gradient-to-b from-[#7A121D] via-[#9B1C2C] to-[#15803D]"
                  />

                  {/* Branch 01: Topic Fork */}
                  <TreeBranchNode
                    stepCode="BRANCH 01"
                    label="What are we talking about?"
                    complete={true}
                    active={activeBranch === 1}
                    reduced={prefersReduced}
                    index={0}
                  >
                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_TOPICS.map((topic) => {
                        const active = selectedTopic === topic.label;
                        return (
                          <motion.button
                            key={topic.label}
                            type="button"
                            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                            onClick={() => {
                              setSelectedTopic(topic.label);
                              setActiveBranch(2);
                              if (
                                !subject ||
                                INQUIRY_TOPICS.some(
                                  (t) => t.defaultSubject === subject
                                )
                              ) {
                                setSubject(topic.defaultSubject);
                              }
                            }}
                            aria-pressed={active}
                            className={`rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition cursor-pointer touch-manipulation ${
                              active
                                ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0] shadow-xs"
                                : "border-[#1A1414]/12 bg-[#ECE9E2]/70 text-[#433B37] hover:border-[#7A121D]/45"
                            }`}
                          >
                            {topic.label}
                          </motion.button>
                        );
                      })}
                    </div>
                  </TreeBranchNode>

                  {/* Branch 02: Timeline Leaf */}
                  <TreeBranchNode
                    stepCode="BRANCH 02"
                    label="Timeline Scope"
                    complete={true}
                    active={activeBranch === 2}
                    reduced={prefersReduced}
                    index={1}
                  >
                    <div className="flex flex-wrap min-[440px]:grid min-[440px]:grid-cols-3 gap-2">
                      {TIMELINES.map((item) => {
                        const active = timeline === item;
                        return (
                          <motion.button
                            key={item}
                            type="button"
                            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                            onClick={() => {
                              setTimeline(item);
                              setActiveBranch(3);
                            }}
                            aria-pressed={active}
                            className={`flex-1 min-w-fit whitespace-nowrap rounded-xl border px-3 py-2 font-mono text-[11px] font-semibold transition cursor-pointer touch-manipulation ${
                              active
                                ? "border-[#7A121D] bg-[#7A121D]/12 text-[#7A121D]"
                                : "border-[#1A1414]/10 bg-[#ECE9E2]/55 text-[#5A504B] hover:border-[#1A1414]/30"
                            }`}
                          >
                            {item}
                          </motion.button>
                        );
                      })}
                    </div>
                  </TreeBranchNode>

                  {/* Branch 03: Identity Roots */}
                  <TreeBranchNode
                    stepCode="BRANCH 03"
                    label="Your Roots (Name & Email)"
                    complete={identityComplete}
                    active={activeBranch === 3}
                    reduced={prefersReduced}
                    index={2}
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A504B]"
                        >
                          Name
                        </label>
                        <div className="relative mt-1.5">
                          <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A121D]/65" />
                          <input
                            id="contact-name"
                            name="name"
                            type="text"
                            required
                            value={name}
                            onFocus={() => setActiveBranch(3)}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your name"
                            className="w-full rounded-xl border border-[#1A1414]/15 bg-[#ECE9E2]/55 py-2.5 pl-10 pr-4 text-base sm:text-sm text-[#1A1414] placeholder:text-[#5A504B]/60 focus:border-[#7A121D] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A504B]"
                        >
                          Email
                        </label>
                        <div className="relative mt-1.5">
                          <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A121D]/65" />
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            required
                            value={email}
                            onFocus={() => setActiveBranch(3)}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full rounded-xl border border-[#1A1414]/15 bg-[#ECE9E2]/55 py-2.5 pl-10 pr-4 text-base sm:text-sm text-[#1A1414] placeholder:text-[#5A504B]/60 focus:border-[#7A121D] focus:bg-white focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </TreeBranchNode>

                  {/* Branch 04: Message Leaf & Terminal Dispatch */}
                  <TreeBranchNode
                    stepCode="BRANCH 04"
                    label="Project Brief & Send"
                    complete={briefComplete}
                    active={activeBranch === 4}
                    reduced={prefersReduced}
                    index={3}
                  >
                    <div className="space-y-4">
                      <div>
                        <label
                          htmlFor="contact-subject"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A504B]"
                        >
                          Subject
                        </label>
                        <input
                          id="contact-subject"
                          name="subject"
                          type="text"
                          required
                          value={subject}
                          onFocus={() => setActiveBranch(4)}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Collaboration, Nexora, HireCue, or a freelance build..."
                          className="mt-1.5 w-full rounded-xl border border-[#1A1414]/15 bg-[#ECE9E2]/55 px-4 py-2.5 text-base sm:text-sm text-[#1A1414] placeholder:text-[#5A504B]/60 focus:border-[#7A121D] focus:bg-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="contact-message"
                            className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A504B]"
                          >
                            <MessageSquare className="h-3.5 w-3.5 text-[#7A121D]" />
                            Message
                          </label>
                          <span className="font-mono text-[10px] text-[#5A504B]/70">
                            {message.length} chars
                          </span>
                        </div>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          required
                          value={message}
                          onFocus={() => setActiveBranch(4)}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share your idea, goals, or how we can build together..."
                          className="mt-1.5 w-full rounded-xl border border-[#1A1414]/15 bg-[#ECE9E2]/55 px-4 py-2.5 text-base sm:text-sm text-[#1A1414] placeholder:text-[#5A504B]/60 focus:border-[#7A121D] focus:bg-white focus:outline-none"
                        />
                      </div>

                      {status.type !== "idle" && (
                        <div
                          role="status"
                          className={`rounded-xl border p-3.5 text-xs sm:text-sm ${
                            status.type === "success"
                              ? "border-[#15803D]/35 bg-[#DCFCE7] text-[#14532D]"
                              : status.type === "unconfigured"
                                ? "border-[#7A121D]/30 bg-[#7A121D]/10 text-[#580B13]"
                                : "border-red-600/35 bg-red-50 text-red-900"
                          }`}
                        >
                          <p>{status.text}</p>
                          {status.type === "unconfigured" && (
                            <a
                              href={mailtoHref}
                              className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#7A121D] underline underline-offset-4"
                            >
                              Send directly via your email client{" "}
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1A1414]/10 pt-4">
                        <motion.button
                          type="submit"
                          disabled={submitting}
                          whileHover={prefersReduced ? undefined : { scale: 1.02 }}
                          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                          className="inline-flex items-center gap-2 rounded-full bg-[#7A121D] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] shadow-sm transition-colors hover:bg-[#580B13] disabled:opacity-60 cursor-pointer touch-manipulation"
                        >
                          <Send className="h-3.5 w-3.5" />
                          {submitting ? "Dispatching..." : "Send Inquiry"}
                        </motion.button>

                        <div className="flex items-center gap-3">
                          <span className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#1A1414]/10 bg-[#ECE9E2] px-2.5 py-1 font-mono text-[10px] text-[#5A504B]">
                            <Sparkles className="h-3 w-3 text-[#7A121D]" />
                            Resend API Ready
                          </span>
                          <a
                            href={mailtoHref}
                            className="font-mono text-xs font-medium text-[#5A504B] hover:text-[#7A121D]"
                          >
                            Or open mail client ↗
                          </a>
                        </div>
                      </div>
                    </div>
                  </TreeBranchNode>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
