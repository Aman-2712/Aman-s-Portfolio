"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-b border-white/10 bg-rich-crimson py-20 sm:py-28 text-band-ink"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 md:pl-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-band-eyebrow">
              01 · About Me
            </p>
            <h1 className="mt-3 font-heading text-4xl sm:text-5xl font-bold tracking-tight text-band-ink">
              More Than Just a{" "}
              <span className="text-band-muted underline decoration-white/40 underline-offset-8">
                Developer.
              </span>
            </h1>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 space-y-6 text-base sm:text-[17px] leading-[1.7] text-band-muted"
          >
            <p>
              I&apos;m a third-year engineering student driven by genuine curiosity
              about how technology can solve real-world problems. Beyond the
              degree, I focus on building practical digital experiences using
              Next.js, React.js, Python, and AI builder workflows.
            </p>
            <p>
              My curiosity pulls me toward software development, artificial
              intelligence, and emerging technologies—not to chase buzzwords,
              but to experiment, test ideas in the real world, and understand
              what creates genuine value for people.
            </p>
            <p>
              Alongside engineering and startups, I freelance to build real
              digital products, co-build{" "}
              <a
                href="https://nexoraedu.co.in"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 font-semibold text-band-eyebrow underline decoration-white/45 underline-offset-4 hover:text-white"
              >
                Nexora Edu <ArrowUpRight className="h-3.5 w-3.5" />
              </a>{" "}
              and <strong className="text-band-ink">HireCue</strong>, develop{" "}
              <span className="font-semibold text-band-ink">THE AURA CLUB</span>,
              and share motivational content to help people stay consistent and
              keep pushing forward.
            </p>

            <blockquote className="mt-8 rounded-2xl border border-edge border-l-4 border-l-crimson-bright bg-surface p-6 sm:p-7 text-ink backdrop-blur-md shadow-md">
              <p className="font-heading text-xl sm:text-2xl font-semibold leading-snug">
                &ldquo;I don&apos;t want to limit myself to learning how
                technology works. I want to understand how it can be used to
                build products, solve problems, and create meaningful
                impact.&rdquo;
              </p>
              <footer className="mt-3 font-mono text-xs font-semibold tracking-wider text-crimson-bright">
                — Shaik. Nadeem Ahmed
              </footer>
            </blockquote>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 grid grid-cols-1 gap-4"
          >
            {[
              {
                num: "01",
                title: "Engineering & Web Stack",
                desc: "Building with Next.js, React.js, HTML & CSS, TypeScript, and Python while applying fundamentals to live prototypes.",
              },
              {
                num: "02",
                title: "AI & Product Mindset",
                desc: "Exploring how intelligent systems and clean product design come together to solve everyday problems.",
              },
              {
                num: "03",
                title: "Entrepreneurial Drive",
                desc: "Co-building Nexora and developing THE AURA CLUB—learning business, teamwork, and execution firsthand.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-edge bg-surface p-6 text-ink shadow-md transition hover:-translate-y-0.5 hover:border-crimson-bright/60"
              >
                <span className="font-mono text-xs font-bold text-crimson-bright">
                  {item.num}
                </span>
                <h2 className="mt-2 font-heading text-lg font-bold text-ink">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
