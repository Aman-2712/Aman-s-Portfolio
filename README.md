# Aman's Portfolio — Shaik. Nadeem Ahmed

Personal builder portfolio for **Shaik. Nadeem Ahmed (Aman)** — Third-year engineering student, Co-founder & Product Builder at **Nexora** (EdTech + **AEI**), Creator of **HireCue**, Founder of **THE AURA CLUB**, Freelancer, and Motivational Content Creator (`@thesigmagrind_`).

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
