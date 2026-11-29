# Aman's Portfolio — Shaik. Nadeem Ahmed

Interactive multi-page portfolio for **Shaik. Nadeem Ahmed (Aman)** — Third-year engineering student, Co-founder & Product Builder at **Nexora** (EdTech + **AEI**), Creator of **HireCue**, Founder of **THE AURA CLUB**, Freelancer, and Motivational Content Creator (**THE SIGMA GRIND** · `@thesigmagrind_`).

## Key Highlights

- **Interactive Hubs & Diagrams:** Animated `ChaptersHub` on `/`, n8n-style `SkillsTree` on `/skills`, radial `@Aman-2712` `ProjectsHub` on `/projects`, and 8-step `JourneyBuildHub` + milestone spotlight on `/journey`.
- **Transparent 2-Branch Contact Tree + WebGL Velvet Shader Lens:** Custom GLSL refraction shader lens revealing velvet textures behind transparent inputs on `/contact`, wired with the official **Resend** SDK (`/api/contact`).
- **Liquid Ink Route Transitions & 3D Portrait Flip:** Full-viewport ink spreads anchored to clicked buttons/capsule dock icons plus interactive portrait-to-Ghibli 3D card flip.
- **MiOs AI & Business Card QR Studio:** Persona-trained `/api/mios` chat drawer and print-ready vector SVG / 300 DPI PNG business card QR generator.

## Tech Stack

- **Framework:** Next.js App Router (`16.4.6`) + React (`19.3.0`) + TypeScript
- **Styling & Motion:** Tailwind CSS v4 + Framer Motion
- **Interactive Graphics:** Three.js / React Three Fiber (`@react-three/fiber`, `@react-three/drei`) + Lucide Icons
- **Utilities & Backend Routes:**
  - `/api/mios` — Interactive **MiOs AI** assistant (supports `GEMINI_API_KEY`, `OPENAI_API_KEY`, or built-in deterministic Persona Core)
  - `/api/contact` — Direct inquiry endpoint (supports `RESEND_API_KEY` or Nodemailer SMTP credentials)
  - Business Card QR Studio (`qrcode` client export to SVG and high-DPI PNG)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment on Vercel (Auto-Deploy from GitHub `main`)

This repository is structured for zero-config Next.js deployment on Vercel:

1. Import **`Aman-2712/Aman-s-Portfolio`** in the [Vercel Dashboard](https://vercel.com/new).
2. Keep the default **Next.js** framework preset (`npm run build`).
3. Optional environment variables (see `.env.local.example`):
   - `RESEND_API_KEY` (or `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) & `CONTACT_TO_EMAIL` for `/api/contact`
   - `GEMINI_API_KEY` or `OPENAI_API_KEY` for live LLM responses in `/api/mios` (defaults cleanly to built-in MiOs Persona Core if unset)
4. Once connected, **every push to `main`** on GitHub automatically builds and deploys the updated portfolio to Vercel production.
