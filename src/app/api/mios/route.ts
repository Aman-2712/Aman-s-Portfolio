import { NextResponse } from "next/server";
import {
  EXPERIENCE_ENTRIES,
  JOURNEY_STAGES,
  PORTFOLIO_IDENTITY,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
  TECHNICAL_PROJECT_SLOTS,
} from "@/data/portfolio";

interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

const MIOS_SYSTEM_PROMPT = `
You are MiOs, the personal AI model trained thoroughly on Shaik. Nadeem Ahmed (also known as Aman) so anyone visiting his portfolio can ask you virtually anything about who he is, what he builds, how he thinks, his freelance work, his motivational mindset content, and how to connect or work with him.

COMPLETE GROUND TRUTH KNOWLEDGE BASE:
1. IDENTITY & STATUS:
- Full Name: Shaik. Nadeem Ahmed (Nickname / Brand handle: Aman / @Aman-2712).
- Current Academic Status: Third-year engineering student (3rd Year). Note: do NOT invent his college name, branch name, or GPA unless provided by Shaik.
- Identity: Third-year engineering student, Startup Co-founder, Product Builder, Freelancer, and Motivational Content Creator.
- Taglines: "BUILDING IDEAS. ENGINEERING POSSIBILITIES." and "Curious by Nature. Engineer by Choice. Entrepreneur by Mind."
- Philosophy: "LEARN. EXPERIMENT. BUILD. REPEAT."
- Core Quote: "I don't want to limit myself to learning how technology works. I want to understand how it can be used to build products, solve problems, and create meaningful impact."
- Availability: OPEN TO COLLABORATIONS & FREELANCE BUILDS.

2. VENTURES & WHAT HE IS BUILDING:
- NEXORA (Co-founder & Product Builder): An EdTech platform being built to help all users—students, employees, and continuous learners—upskill and grow.
  * Nexora Edu (https://nexoraedu.co.in) is LIVE: helps users explore educational streams, courses, colleges, examinations, and structured growth pathways.
  * AEI — Adaptive Educational Intelligence (IN DEVELOPMENT): Flagship adaptive learning and career intelligence engine inside Nexora.
- HIRECUE (Creator · Product & AI Builder): An intelligent AI resume screening and interview platform built to help companies screen candidates faster, run structured screening interviews, and make hiring easy.
- THE AURA CLUB (Founder · Clothing Brand Development): Emerging minimal apparel and clothing brand centered on everyday premium T-shirts, original embroidery, personalized embroidery concepts, and future expansion into gymwear and activewear.

3. REAL GITHUB PROJECTS (@Aman-2712 — https://github.com/Aman-2712):
- RecruitiX-App: AI agent web application developed for companies (TypeScript + Python backend, live at https://recruiti-x-app.vercel.app).
- Aquasentinel (AquaSentinel V1.0): Complete software and hardware unified flood intelligence, automated FieldShield, and disaster management system for Visakhapatnam (TypeScript).
- MedMapAi: AI-focused medical & resource mapping build on GitHub.
- EPA & Health-Resource-App: TypeScript AI web applications.

4. FREELANCING & MOTIVATION:
- Freelance Product Builder: Works with clients, teams, and founders to build Next.js/React websites, full-stack digital products, and AI builder workflows/automations.
- Motivations & Mindset: Actively motivates young builders and people around him through mindset and discipline content on Instagram (@thesigmagrind_).

5. TECHNICAL STACK:
- Programming & Web Stack: Next.js, React.js, HTML & CSS, TypeScript, Python.
- AI Builder & Automation: AI Builder, Workflow Automation (n8n), Artificial Intelligence, Prompt & Context Design.
- Product & Architecture: Full-Stack Development, Web Technologies, Software Architecture, Product Prototyping.

6. PROCESS / HOW HE BUILDS (8-Step Engineering & Product Playbook):
1) Identify a problem -> 2) Explore all the possible ways to solve it -> 3) Explore and solve all the cons of the problem -> 4) Describe the tech stack needed -> 5) Get a PRD ready for the project -> 6) Build the solution -> 7) Introduce it to the world -> 8) Keep making it better.

7. CHANNELS & DIRECT CONTACT:
- Email: shaiknadeem271226@gmail.com
- LinkedIn: https://www.linkedin.com/in/nadeem-shaik-458981343
- GitHub: https://github.com/Aman-2712
- X / Twitter: https://x.com/NadeemAhmed2312
- Instagram Accounts (3 specialized profiles):
  * Personal (@amxn._sx9m4_): everyday student & builder life
  * Nexora (@buildwith.nexora): official EdTech & product updates
  * THE SIGMA GRIND (@thesigmagrind_): motivational content & discipline

RESPONSE STYLE:
- Answer clearly, warmly, and directly from this knowledge base with startup-builder energy.
- Never fabricate internships, fake awards, unstated college/branch names, or fake metrics.
- Keep answers scannable (concise paragraphs or crisp bullets, ~80–160 words unless detailed breakdown is requested).
`.trim();

function buildLocalMiosReply(queryRaw: string): string {
  const q = queryRaw.toLowerCase();

  const topics: Array<{
    test: RegExp;
    reply: string;
  }> = [
    {
      test: /\b(who|about|aman|nadeem|shaik|intro|introduce|summary|tell me|everything|yourself|him)\b/,
      reply: `**Shaik. Nadeem Ahmed** (also known as **Aman**) is a **third-year engineering student**, **startup co-founder**, **freelance product builder**, and **motivational creator**.\n\n• **Tagline:** "${PORTFOLIO_IDENTITY.primaryTagline}"\n• **What He's Building:** **Nexora** (EdTech + **AEI**, live at \`nexoraedu.co.in\`), **HireCue** (AI resume screening & interviews for companies), and **THE AURA CLUB** (minimal clothing brand).\n• **Beyond Startups:** Builds client products as a freelancer and creates motivational content via **@thesigmagrind_**.`,
    },
    {
      test: /\b(nexora|edu|aei|edtech|learning|adaptive)\b/,
      reply: `At **Nexora**, Shaik serves as **${PORTFOLIO_IDENTITY.nexoraRole}**.\n\n• **Mission:** Helping **students, employees, and continuous learners** get better across every stage.\n• **Nexora Edu (Live — nexoraedu.co.in):** Helps users explore educational streams, courses, colleges, examinations, and growth pathways.\n• **AEI — Adaptive Educational Intelligence (Building):** Flagship adaptive intelligence engine inside Nexora being built to personalize educational & career development.`,
    },
    {
      test: /\b(hirecue|hire|hiring|recruit|resume|interview|screen)\b/,
      reply: `**HireCue** is an intelligent **AI resume screening and interview platform** Shaik built to help companies hire smarter and faster.\n\n• **AI Resume Screening:** Evaluates candidate resumes against job requirements automatically.\n• **Structured AI Interviews:** Streamlines screening interviews so hiring teams make clear decisions without manual bottlenecks.`,
    },
    {
      test: /\b(aura|club|fashion|cloth|clothing|apparel|shirt|embroider|gym)\b/,
      reply: `**THE AURA CLUB** is the **clothing brand** Shaik is building—centered on minimal aesthetics, premium everyday T-shirts, original embroidery, and personalized embroidery concepts, with future plans expanding into gymwear and activewear.`,
    },
    {
      test: /\b(github|project|projects|repo|built|build|recruitix|aqua|sentinel|medmap|epa|health)\b/,
      reply: `Across startup platforms and his **@Aman-2712** GitHub profile, Shaik has built:\n\n• **Flagship Ventures:** **Nexora** (+ AEI), **HireCue**, and **THE AURA CLUB**\n• **GitHub Repositories:**\n${TECHNICAL_PROJECT_SLOTS.map(
        (p) => `  - **${p.title}** (${p.category}): ${p.shortDescription}`
      ).join("\n")}`,
    },
    {
      test: /\b(freelanc\w*|client\w*|service\w*|hire him|build for me|mvp\w*|agency|work with)\b/,
      reply: `Yes—Shaik actively **freelances and builds digital products** for founders, teams, and businesses!\n\n• **What he builds:** Modern **Next.js & React.js** web apps, **AI Builder** assistants/workflows (like MiOs or n8n pipelines), and responsive 0→1 product MVPs.\n• **Reach out:** Message via the portfolio **/contact** page or email **${PORTFOLIO_IDENTITY.email}**.`,
    },
    {
      test: /\b(motivat\w*|inspire\w*|mindset|sigma|discipline|content|quote|philosophy|ethos)\b/,
      reply: `Giving **motivation to people** and sharing a high-agency builder mindset is core to who Shaik is—both offline with peers and on his dedicated Instagram channel **@thesigmagrind_**.\n\n• **Motto:** *"${PORTFOLIO_IDENTITY.alternativeTagline}"*\n• **Ethos:** **LEARN. EXPERIMENT. BUILD. REPEAT.**\n• **Quote:** *"I don't want to limit myself to learning how technology works. I want to understand how it can be used to build products, solve problems, and create meaningful impact."*`,
    },
    {
      test: /\b(skill|stack|tech|next|react|python|html|css|typescript|n8n|automation|ai|code|program|tool)\b/,
      reply: `Shaik's practical tech stack is organized like an n8n workflow:\n\n• **${SKILL_CATEGORIES[0].title}:** ${SKILL_CATEGORIES[0].items.join(", ")}\n• **${SKILL_CATEGORIES[1].title}:** ${SKILL_CATEGORIES[1].items.join(", ")}\n• **${SKILL_CATEGORIES[2].title}:** ${SKILL_CATEGORIES[2].items.join(", ")}`,
    },
    {
      test: /\b(journey|process|how he builds|stage\w*|experience|ownership|lead|team|prd|structure)\b/,
      reply: `Shaik follows an 8-step structure for building anything:\n\n${JOURNEY_STAGES.map(
        (s) => `${s.step} **${s.title}** — ${s.detail}`
      ).join("\n")}\n\nHis hands-on ownership centers on **${EXPERIENCE_ENTRIES.map((e) => e.organization).join("** and **")}**.`,
    },
    {
      test: /\b(college|year|degree|study|education|intern|job|resume|cv|gpa|branch)\b/,
      reply: `Shaik is a **third-year engineering student (3rd Year)**—he keeps his credentials 100% honest without fabricated corporate internships or inflated claims. His real proof-of-work lies in building **Nexora**, **HireCue**, **THE AURA CLUB**, client **freelance products**, and public **@Aman-2712** repositories.`,
    },
    {
      test: /\b(contact|email|mail|collab|collaborate|reach|connect|social|insta|instagram|github|linkedin|twitter|x)\b/,
      reply: `He's **open to collaborations, startup ideas, and freelance product builds**.\n\n• **Email:** ${PORTFOLIO_IDENTITY.email}\n• **LinkedIn:** ${SOCIAL_LINKS[0].handle} (${SOCIAL_LINKS[0].url})\n• **GitHub:** ${SOCIAL_LINKS[1].handle} (${SOCIAL_LINKS[1].url})\n• **X / Twitter:** ${SOCIAL_LINKS[2].handle}\n• **Instagram (3 Channels):**\n  - Personal: **@amxn._sx9m4_**\n  - Nexora: **@buildwith.nexora**\n  - THE SIGMA GRIND: **@thesigmagrind_**`,
    },
    {
      test: /\b(portfolio|website|mios|design|ui|who built)\b/,
      reply: `This portfolio was engineered with **Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Three.js**, featuring an interactive **n8n Skill Tree**, portrait-to-Ghibli flip artwork, Liquid Ink route transitions, and **MiOs AI**—built specifically so visitors can explore Shaik's authentic journey.`,
    },
  ];

  const matched = topics.filter((t) => t.test.test(q));
  if (matched.length > 0) {
    return matched
      .slice(0, 3)
      .map((m) => m.reply)
      .join("\n\n---\n\n");
  }

  return `I'm **MiOs**, trained thoroughly on **Shaik. Nadeem Ahmed (Aman)**—ask me anything about him!\n\nHere's what I can walk you through in depth:\n• **Identity:** Third-year engineering student, **Freelancer**, **Motivator**, and **Startup Co-founder**\n• **What He's Building:** **Nexora** (EdTech + **AEI**), **HireCue** (AI resume screening & interviews), & **THE AURA CLUB** (clothing brand)\n• **GitHub Builds (@Aman-2712):** RecruitiX-App, Aquasentinel, MedMapAi, EPA, Health-Resource-App\n• **Stack:** Next.js, React.js, HTML & CSS, TypeScript, Python, AI Builder & n8n Workflows\n• **Mindset & Connect:** Motivational channel **@thesigmagrind_**, freelance builds, and direct links.\n\nWhat would you like to know about Shaik?`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      message?: string;
      history?: ChatTurn[];
    };
    const message = (body.message || "").trim();
    const history = Array.isArray(body.history) ? body.history.slice(-6) : [];

    if (!message) {
      return NextResponse.json(
        { ok: false, message: "Please ask a question for MiOs." },
        { status: 400 }
      );
    }

    // Option 1: Live Gemini API if GEMINI_API_KEY is configured
    if (process.env.GEMINI_API_KEY) {
      try {
        const contents = [
          ...history.map((turn) => ({
            role: turn.role === "assistant" ? "model" : "user",
            parts: [{ text: turn.content }],
          })),
          { role: "user", parts: [{ text: message }] },
        ];

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: MIOS_SYSTEM_PROMPT }] },
              contents,
              generationConfig: {
                temperature: 0.5,
                maxOutputTokens: 420,
              },
            }),
          }
        );

        if (geminiRes.ok) {
          const data = (await geminiRes.json()) as {
            candidates?: Array<{
              content?: { parts?: Array<{ text?: string }> };
            }>;
          };
          const text =
            data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (text) {
            return NextResponse.json({
              ok: true,
              reply: text,
              engine: "MiOs · Gemini Live",
            });
          }
        }
      } catch {
        // Fall through to OpenAI or Local Persona Core
      }
    }

    // Option 2: Live OpenAI API if OPENAI_API_KEY is configured
    if (process.env.OPENAI_API_KEY) {
      try {
        const openaiRes = await fetch(
          "https://api.openai.com/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "gpt-4o-mini",
              temperature: 0.5,
              max_tokens: 420,
              messages: [
                { role: "system", content: MIOS_SYSTEM_PROMPT },
                ...history,
                { role: "user", content: message },
              ],
            }),
          }
        );

        if (openaiRes.ok) {
          const data = (await openaiRes.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
          };
          const text = data.choices?.[0]?.message?.content?.trim();
          if (text) {
            return NextResponse.json({
              ok: true,
              reply: text,
              engine: "MiOs · OpenAI Live",
            });
          }
        }
      } catch {
        // Fall through to Local Persona Core
      }
    }

    // Default: Deterministic MiOs Persona Core grounded thoroughly in Shaik's complete profile
    const reply = buildLocalMiosReply(message);
    return NextResponse.json({
      ok: true,
      reply,
      engine: "MiOs · Persona Core",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid MiOs request." },
      { status: 400 }
    );
  }
}
