"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Bot, Sparkles, Terminal, X } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  engine?: string;
}

const STARTER_PROMPTS = [
  "Who is Shaik?",
  "Nexora & AEI",
  "HireCue",
  "THE AURA CLUB",
  "Freelance",
  "Stack",
];

function renderInlineFormatting(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-bold text-crimson-bright">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={idx} className="italic text-stone">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function FormattedMiosText({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        if (trimmed === "---") {
          return <hr key={i} className="my-2 border-edge" />;
        }
        return <p key={i}>{renderInlineFormatting(line)}</p>;
      })}
    </div>
  );
}

export function MiosAssistant({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "mios-welcome",
      role: "assistant",
      content:
        "Hey! I'm **MiOs**, Shaik's personal AI. Ask me anything about him, his work, or his ventures.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const msgCounterRef = useRef(0);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const sendPrompt = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    msgCounterRef.current += 1;
    const userMsg: Message = {
      id: `u-${msgCounterRef.current}`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg].map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/mios", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        reply?: string;
        engine?: string;
        message?: string;
      };

      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${msgCounterRef.current}`,
          role: "assistant",
          content:
            data.reply ||
            data.message ||
            "MiOs couldn't process that right now. Try asking about Nexora, THE AURA CLUB, or his tech stack.",
          engine: data.engine || "MiOs",
        },
      ]);
    } catch {
      msgCounterRef.current += 1;
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${msgCounterRef.current}`,
          role: "assistant",
          content:
            "Network issue reaching `/api/mios`. Please try again in a moment.",
          engine: "MiOs",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="MiOs Personal AI Assistant"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-[max(4.75rem,calc(env(safe-area-inset-bottom)+4rem))] md:bottom-4 right-3 left-3 sm:left-auto sm:right-4 z-50 sm:w-[440px] max-h-[75dvh] sm:max-h-[82dvh] flex flex-col overflow-hidden rounded-2xl border border-edge-strong bg-surface backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.72)]"
          >
            <div className="flex items-center justify-between border-b border-white/12 bg-black px-4 py-3.5 text-[#F4F7FB]">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-crimson text-brand-ink">
                  <Bot className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-heading text-sm font-bold">
                      MiOs AI
                    </span>
                    <span className="rounded-full bg-[#22C55E]/20 px-2 py-0.5 font-mono text-[9px] text-[#86EFAC]">
                      ● ONLINE
                    </span>
                  </div>
                  <p className="font-mono text-[10px] text-[#C4CEDB]/75">
                    Trained on Shaik. Nadeem Ahmed
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close MiOs AI"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 text-[#C4CEDB] transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto bg-canvas px-4 py-4 space-y-4"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-xs ${
                      msg.role === "user"
                        ? "bg-crimson text-brand-ink"
                        : "border border-edge bg-surface text-ink"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <FormattedMiosText content={msg.content} />
                    ) : (
                      msg.content
                    )}
                  </div>
                  {msg.engine && (
                    <span className="mt-1 font-mono text-[9px] uppercase tracking-wider text-muted">
                      {msg.engine}
                    </span>
                  )}
                </div>
              ))}

              {loading && (
                <div className="inline-flex items-center gap-2 rounded-xl border border-crimson/35 bg-surface px-3.5 py-2 font-mono text-xs text-crimson-bright">
                  <Terminal className="h-3.5 w-3.5 animate-pulse" />
                  MiOs is thinking...
                </div>
              )}
            </div>

            <div className="border-t border-edge bg-surface-recessed px-4 py-2.5">
              <div className="flex flex-wrap gap-1.5">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendPrompt(prompt)}
                    className="rounded-full border border-edge bg-surface px-3 py-1 font-mono text-[10px] font-medium text-ink transition hover:border-crimson-bright hover:text-crimson-bright cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendPrompt(input);
              }}
              className="flex items-center gap-2 border-t border-edge bg-surface p-3"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-crimson-bright" />
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask MiOs anything about Shaik..."
                className="flex-1 bg-transparent text-base sm:text-sm text-ink placeholder:text-muted/70 focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message to MiOs"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-crimson text-brand-ink transition hover:bg-crimson-deep disabled:opacity-40 cursor-pointer"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
    </AnimatePresence>
  );
}
