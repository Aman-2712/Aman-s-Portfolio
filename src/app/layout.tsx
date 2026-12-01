import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Outfit, Syne } from "next/font/google";
import { SiteLayout } from "@/components/SiteLayout";
import "./globals.css";

// Closest open-source Bauhaus geometric match to Alro (with 'Alro' prioritized in CSS)
const outfitBody = Outfit({
  variable: "--font-alro-fallback",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

// Closest open-source modern branding display match to Ancola (with 'Ancola' prioritized in CSS)
const syneHeading = Syne({
  variable: "--font-ancola-fallback",
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://aman-s-portfolio-ochre.vercel.app"),
  title:
    "Shaik. Nadeem Ahmed — Engineering Student, Entrepreneur & Product Builder",
  description:
    "Building ideas. Engineering possibilities. Personal 3D portfolio of Shaik. Nadeem Ahmed — third-year engineering student, Co-founder & Product Builder at Nexora, founder of THE AURA CLUB, featuring MiOs AI.",
  keywords: [
    "Shaik. Nadeem Ahmed",
    "Aman",
    "Nexora",
    "Nexora Edu",
    "THE AURA CLUB",
    "MiOs AI",
    "Engineering Student Portfolio",
    "Product Builder",
  ],
  authors: [{ name: "Shaik. Nadeem Ahmed" }],
  openGraph: {
    url: "https://aman-s-portfolio-ochre.vercel.app",
    title: "Shaik. Nadeem Ahmed — Building Ideas. Engineering Possibilities.",
    description:
      "Third-year engineering student, Co-founder & Product Builder at Nexora, and builder turning ideas into meaningful digital products.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shaik. Nadeem Ahmed — Builder & Entrepreneur",
    description:
      "Curious by Nature. Engineer by Choice. Entrepreneur by Mind.",
    creator: "@NadeemAhmed2312",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${outfitBody.variable} ${syneHeading.variable} ${jetbrainsMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-[100dvh] bg-canvas text-ink font-sans selection:bg-crimson/30 selection:text-ink overflow-x-hidden">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
