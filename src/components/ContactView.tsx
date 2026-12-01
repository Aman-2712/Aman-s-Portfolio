"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MessageSquare,
  Send,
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
import { SocialWheelCarousel } from "./SocialWheelCarousel";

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

const CAROUSEL_VARIANTS = {
  enter: (dir: number) => ({ opacity: 0, x: dir >= 0 ? 48 : -48 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir >= 0 ? -48 : 48 }),
};

export function ContactView() {
  const prefersReduced = Boolean(useReducedMotion());
  const [copied, setCopied] = useState(false);

  const [slide, setSlide] = useState<0 | 1 | 2>(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error" | "unconfigured";
    text: string;
  }>({ type: "idle", text: "" });

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const goToSlide = (nextSlide: 0 | 1 | 2) => {
    setDirection(nextSlide >= slide ? 1 : -1);
    setSlide(nextSlide);
  };

  const handleNextStep = () => {
    setStatus({ type: "idle", text: "" });
    if (!name.trim() || !email.trim()) {
      setStatus({
        type: "error",
        text: "Please enter your name and email address to continue.",
      });
      return;
    }
    if (!emailRegex.test(email.trim())) {
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }
    goToSlide(1);
  };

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
        goToSlide(2);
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
      {/* Band 1: Online Presence — Crimson-Midnight Gradient + Seamless Circular Wheel */}
      <section className="relative overflow-hidden border-b border-white/10 bg-rich-crimson pt-20 pb-10 sm:pt-28 sm:pb-14 text-[#ECE6DB]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl xl:max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">
                08 · Online Presence
              </p>
              <h1 className="mt-3 font-heading text-3xl min-[380px]:text-4xl sm:text-5xl font-bold tracking-tight text-[#ECE6DB]">
                Find Me Around{" "}
                <span className="text-[#C7BFB1] underline decoration-amber-300/60 underline-offset-8">
                  The Internet.
                </span>
              </h1>
              <p className="mt-4 text-base text-[#C7BFB1]/90">
                Spin the wheel or click any icon—tap the top icon to open that
                profile directly.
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
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-surface text-ink shadow-xs transition-all hover:-translate-y-0.5 hover:border-crimson hover:bg-crimson hover:text-[#F7F5F0]"
                >
                  <SocialIcon platform={item.platform} className="h-4 w-4" />
                </a>
              ))}
              <InstagramTreeButton variant="light" direction="down" align="right" />
            </div>
          </div>
        </div>

        <SocialWheelCarousel />
      </section>

      {/* Band 2: Contact Form — Midnight Navy Grid + Crimson Accents */}
      <section className="relative bg-canvas py-20 sm:py-28 bg-warm-grid">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-crimson-bright">
                  09 · Contact
                </p>
                <h2 className="mt-3 font-heading text-3xl sm:text-5xl font-bold tracking-tight text-ink">
                  Have an Idea?{" "}
                  <span className="text-crimson-bright">Let&apos;s Build</span>{" "}
                  Something.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted">
                  I&apos;m always interested in connecting with people who are
                  passionate about technology, innovation, entrepreneurship, and
                  building meaningful things.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center justify-between rounded-2xl border border-edge bg-surface p-4 shadow-xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="h-4 w-4 shrink-0 text-crimson-bright" />
                      <a
                        href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                        className="truncate font-mono text-xs sm:text-sm font-medium text-ink hover:text-crimson-bright"
                      >
                        {PORTFOLIO_IDENTITY.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="ml-3 inline-flex items-center gap-1 rounded-full border border-edge bg-surface-raised px-3 py-1.5 font-mono text-[11px] font-medium text-stone hover:text-crimson-bright cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[#4ADE80]" /> Copied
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
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-surface text-ink transition hover:border-crimson hover:bg-crimson hover:text-[#F7F5F0]"
                      >
                        <SocialIcon platform={s.platform} className="h-4 w-4" />
                      </a>
                    ))}
                    <InstagramTreeButton variant="light" direction="down" align="auto" />
                  </div>
                </div>
              </div>

              <div className="mt-10 hidden lg:flex items-center gap-2 rounded-2xl border border-edge bg-surface p-4 font-mono text-xs text-stone">
                <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                <span>{PORTFOLIO_IDENTITY.availability}</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={(e) => {
                  if (slide === 0) {
                    e.preventDefault();
                    handleNextStep();
                    return;
                  }
                  handleSubmit(e);
                }}
                noValidate
                aria-label="Contact Carousel Form"
                className="overflow-hidden rounded-3xl border border-edge-strong bg-surface shadow-md"
              >
                {/* Clean Rich Crimson Header with Interactive Carousel Step Tabs */}
                <div className="relative bg-rich-crimson px-6 py-4 text-[#ECE6DB]">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-heading text-base font-bold leading-tight">
                        Send a Message
                      </p>
                      <p className="truncate font-mono text-[10px] text-[#C7BFB1]/85">
                        {PORTFOLIO_IDENTITY.email}
                      </p>
                    </div>

                    {slide !== 2 && (
                      <div
                        role="tablist"
                        aria-label="Form steps"
                        className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-[#091120]/75 p-1"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={slide === 0}
                          onClick={() => {
                            setStatus({ type: "idle", text: "" });
                            goToSlide(0);
                          }}
                          className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold transition cursor-pointer ${
                            slide === 0
                              ? "bg-[#ECE6DB] text-[#580B13]"
                              : "text-[#C7BFB1] hover:text-white"
                          }`}
                        >
                          01 Details
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={slide === 1}
                          onClick={() => {
                            if (slide === 0) {
                              handleNextStep();
                            } else {
                              goToSlide(1);
                            }
                          }}
                          className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold transition cursor-pointer ${
                            slide === 1
                              ? "bg-[#ECE6DB] text-[#580B13]"
                              : "text-[#C7BFB1] hover:text-white"
                          }`}
                        >
                          02 Message
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Horizontal Carousel Progress Bar */}
                  <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-white/15">
                    <motion.div
                      initial={false}
                      animate={{
                        width: slide === 0 ? "50%" : "100%",
                      }}
                      transition={
                        prefersReduced
                          ? { duration: 0.1 }
                          : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
                      }
                      className={`h-full rounded-full ${
                        slide === 2 ? "bg-[#22C55E]" : "bg-[#ECE6DB]"
                      }`}
                    />
                  </div>
                </div>

                {/* Horizontal Carousel Slides Container */}
                <div className="overflow-hidden p-6 sm:p-8">
                  <AnimatePresence mode="wait" custom={direction} initial={false}>
                    {slide === 0 ? (
                      <motion.div
                        key="carousel-slide-details"
                        custom={direction}
                        variants={CAROUSEL_VARIANTS}
                        initial={prefersReduced ? false : "enter"}
                        animate="center"
                        exit={prefersReduced ? undefined : "exit"}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-5"
                      >
                        <div>
                          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-crimson-bright">
                            Step 01 · Your Details
                          </p>
                          <p className="mt-1 text-sm text-muted">
                            Enter your name and email so I can reply directly to you.
                          </p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label
                              htmlFor="contact-name"
                              className="block font-mono text-xs font-semibold uppercase tracking-wider text-muted"
                            >
                              Name
                            </label>
                            <div className="relative mt-2">
                              <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-crimson-bright/80" />
                              <input
                                id="contact-name"
                                name="name"
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your name"
                                className="w-full rounded-xl border border-edge bg-surface-recessed py-3 pl-10 pr-4 text-base sm:text-sm text-ink placeholder:text-muted/65 focus:border-crimson-bright focus:bg-surface-raised focus:outline-none"
                              />
                            </div>
                          </div>

                          <div>
                            <label
                              htmlFor="contact-email"
                              className="block font-mono text-xs font-semibold uppercase tracking-wider text-muted"
                            >
                              Email
                            </label>
                            <div className="relative mt-2">
                              <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-crimson-bright/80" />
                              <input
                                id="contact-email"
                                name="email"
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                className="w-full rounded-xl border border-edge bg-surface-recessed py-3 pl-10 pr-4 text-base sm:text-sm text-ink placeholder:text-muted/65 focus:border-crimson-bright focus:bg-surface-raised focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>

                        {status.type === "error" && (
                          <div
                            role="status"
                            className="alert-error-box rounded-xl border p-3.5 text-xs sm:text-sm"
                          >
                            {status.text}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-edge pt-5">
                          <div className="flex items-center gap-1.5" aria-hidden="true">
                            <span className="h-2 w-6 rounded-full bg-crimson" />
                            <span className="h-2 w-2 rounded-full bg-edge-strong" />
                          </div>

                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] shadow-sm transition hover:bg-crimson-deep cursor-pointer touch-manipulation"
                          >
                            <span>Next: Message</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    ) : slide === 1 ? (
                      <motion.div
                        key="carousel-slide-message"
                        custom={direction}
                        variants={CAROUSEL_VARIANTS}
                        initial={prefersReduced ? false : "enter"}
                        animate="center"
                        exit={prefersReduced ? undefined : "exit"}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-edge bg-surface-raised px-3.5 py-2.5 text-xs">
                          <span className="truncate font-mono text-stone">
                            From: <strong className="text-ink">{name}</strong> ({email})
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setStatus({ type: "idle", text: "" });
                              goToSlide(0);
                            }}
                            className="font-mono text-[11px] font-semibold text-crimson-bright hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>

                        <div>
                          <label
                            htmlFor="contact-subject"
                            className="block font-mono text-xs font-semibold uppercase tracking-wider text-muted"
                          >
                            Subject
                          </label>
                          <input
                            id="contact-subject"
                            name="subject"
                            type="text"
                            required
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            placeholder="Collaboration, Nexora, HireCue, or a project..."
                            className="mt-2 w-full rounded-xl border border-edge bg-surface-recessed px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/65 focus:border-crimson-bright focus:bg-surface-raised focus:outline-none"
                          />
                        </div>

                        <div>
                          <div className="flex items-center justify-between">
                            <label
                              htmlFor="contact-message"
                              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted"
                            >
                              <MessageSquare className="h-3.5 w-3.5 text-crimson-bright" />
                              Message
                            </label>
                            <span className="font-mono text-[10px] text-muted">
                              {message.length} chars
                            </span>
                          </div>
                          <textarea
                            id="contact-message"
                            name="message"
                            rows={4}
                            required
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            placeholder="Tell me what you're building or how we can work together..."
                            className="mt-2 w-full rounded-xl border border-edge bg-surface-recessed px-4 py-3 text-base sm:text-sm text-ink placeholder:text-muted/65 focus:border-crimson-bright focus:bg-surface-raised focus:outline-none"
                          />
                        </div>

                        {status.type !== "idle" && (
                          <div
                            role="status"
                            className={`rounded-xl border p-3.5 text-xs sm:text-sm ${
                              status.type === "unconfigured"
                                ? "badge-crimson"
                                : "alert-error-box"
                            }`}
                          >
                            <p>{status.text}</p>
                            {status.type === "unconfigured" && (
                              <a
                                href={mailtoHref}
                                className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-crimson-bright underline underline-offset-4"
                              >
                                Send directly via your email client{" "}
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </a>
                            )}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-edge pt-5">
                          <button
                            type="button"
                            onClick={() => {
                              setStatus({ type: "idle", text: "" });
                              goToSlide(0);
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-edge bg-surface-raised px-4 py-2.5 text-xs font-semibold text-ink transition hover:border-crimson-bright hover:text-crimson-bright cursor-pointer touch-manipulation"
                          >
                            <ArrowLeft className="h-3.5 w-3.5" />
                            Back
                          </button>

                          <div className="flex flex-wrap items-center gap-3">
                            <a
                              href={mailtoHref}
                              className="hidden sm:inline font-mono text-xs font-medium text-muted hover:text-crimson-bright"
                            >
                              Mail client ↗
                            </a>
                            <button
                              type="submit"
                              disabled={submitting}
                              className="inline-flex items-center gap-2 rounded-full bg-crimson px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] shadow-sm transition hover:bg-crimson-deep disabled:opacity-60 cursor-pointer touch-manipulation"
                            >
                              <Send className="h-3.5 w-3.5" />
                              {submitting ? "Sending..." : "Send Message"}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="carousel-slide-sent"
                        custom={direction}
                        variants={CAROUSEL_VARIANTS}
                        initial={prefersReduced ? false : "enter"}
                        animate="center"
                        exit={prefersReduced ? undefined : "exit"}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="py-8 text-center space-y-4"
                      >
                        <div className="badge-live mx-auto flex h-12 w-12 items-center justify-center rounded-full border">
                          <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <h3 className="font-heading text-2xl font-bold text-ink">
                          Message Sent
                        </h3>
                        <p className="mx-auto max-w-md text-sm text-muted">
                          {status.text}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setStatus({ type: "idle", text: "" });
                            goToSlide(0);
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F7F5F0] transition hover:bg-crimson-deep cursor-pointer"
                        >
                          Send Another Message
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
