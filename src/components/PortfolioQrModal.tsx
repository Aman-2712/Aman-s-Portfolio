"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import QRCode from "qrcode";
import { Download, Printer, QrCode, X } from "lucide-react";
import { PORTFOLIO_IDENTITY } from "@/data/portfolio";

export function PortfolioQrModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [customUrl, setCustomUrl] = useState<string | null>(null);
  const [qrColor, setQrColor] = useState<"#5C0E16" | "#1A1414">("#5C0E16");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [qrSvg, setQrSvg] = useState<string>("");

  const targetUrl =
    customUrl !== null
      ? customUrl
      : typeof window !== "undefined" && window.location?.origin
        ? window.location.origin
        : "http://localhost:3000";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    const cleanUrl = targetUrl.trim() || "http://localhost:3000";
    let cancelled = false;

    const generate = async () => {
      try {
        const [pngUrl, svgMarkup] = await Promise.all([
          QRCode.toDataURL(cleanUrl, {
            width: 1200,
            margin: 2,
            errorCorrectionLevel: "H",
            color: { dark: qrColor, light: "#F7F5F0" },
          }),
          QRCode.toString(cleanUrl, {
            type: "svg",
            margin: 2,
            errorCorrectionLevel: "H",
            color: { dark: qrColor, light: "#F7F5F0" },
          }),
        ]);
        if (!cancelled) {
          setQrDataUrl(pngUrl);
          setQrSvg(svgMarkup);
        }
      } catch {
        // Ignore transient invalid input while editing URL
      }
    };

    generate();
    return () => {
      cancelled = true;
    };
  }, [targetUrl, qrColor]);

  const downloadPng = () => {
    if (!qrDataUrl) return;
    const a = document.createElement("a");
    a.href = qrDataUrl;
    a.download = "shaik-nadeem-portfolio-qr.png";
    a.click();
  };

  const downloadSvg = () => {
    if (!qrSvg) return;
    const blob = new Blob([qrSvg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "shaik-nadeem-portfolio-qr.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadBusinessCardPng = () => {
    if (!qrDataUrl) return;
    const canvas = document.createElement("canvas");
    // 3.5" x 2" @ 300 DPI = 1050 x 600 px print card
    canvas.width = 1050;
    canvas.height = 600;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Rich Dark Red card canvas
    const grad = ctx.createLinearGradient(0, 0, 1050, 600);
    grad.addColorStop(0, "#66111A");
    grad.addColorStop(0.55, "#560D15");
    grad.addColorStop(1, "#3B070D");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1050, 600);

    // Subtle warm frame border
    ctx.strokeStyle = "rgba(236, 233, 226, 0.28)";
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, 994, 544);

    // Brand label
    ctx.fillStyle = "#FCD34D";
    ctx.font = "600 18px monospace";
    ctx.fillText("PORTFOLIO & VENTURES", 68, 98);

    // Name
    ctx.fillStyle = "#F7F5F0";
    ctx.font = "bold 46px sans-serif";
    ctx.fillText("SHAIK. NADEEM AHMED", 68, 165);

    // Role subtitle
    ctx.fillStyle = "#ECE9E2";
    ctx.font = "500 22px sans-serif";
    ctx.fillText(
      "Co-founder @ Nexora · Creator of HireCue · Builder",
      68,
      212
    );

    // Ventures & contact lines
    ctx.fillStyle = "rgba(236, 233, 226, 0.85)";
    ctx.font = "500 20px monospace";
    ctx.fillText(`Email  : ${PORTFOLIO_IDENTITY.email}`, 68, 395);
    ctx.fillText("GitHub : @Aman-2712", 68, 434);
    const cleanDisplayUrl = targetUrl.trim().replace(/^https?:\/\//, "");
    const clippedUrl =
      cleanDisplayUrl.length > 34
        ? `${cleanDisplayUrl.slice(0, 31)}...`
        : cleanDisplayUrl;
    ctx.fillText(`Web    : ${clippedUrl}`, 68, 473);

    // Tagline footer inside card
    ctx.fillStyle = "#FCD34D";
    ctx.font = "600 17px monospace";
    ctx.fillText("SCAN TO EXPLORE PORTFOLIO", 68, 535);

    // Draw high-res QR code on right half inside rounded cream frame
    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = "#F7F5F0";
      ctx.beginPath();
      ctx.roundRect(700, 130, 290, 290, 22);
      ctx.fill();
      ctx.drawImage(img, 715, 145, 260, 260);

      ctx.fillStyle = "#ECE9E2";
      ctx.font = "600 16px monospace";
      ctx.fillText("SHA-2712 · PORTFOLIO", 745, 456);

      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = "shaik-nadeem-business-card-300dpi.png";
      link.click();
    };
    img.src = qrDataUrl;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Printable Business Card QR Code Generator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-3xl border border-[#1A1414]/15 bg-[#F7F5F0] text-[#1A1414] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#1A1414]/10 bg-rich-crimson px-6 py-4 text-[#F7F5F0]">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECE9E2] text-[#5C0E16]">
                  <QrCode className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold">
                    Business Card QR Studio
                  </h3>
                  <p className="font-mono text-[11px] text-[#E3DFD6]/80">
                    Print-ready Vector SVG, 1200px PNG &amp; 300 DPI Card
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Business Card QR Studio"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 text-[#E3DFD6] transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 sm:p-7 space-y-5 sm:space-y-6">
              {/* Live 3.5" x 2" Business Card Preview */}
              <div className="rounded-2xl bg-rich-crimson p-5 sm:p-6 text-[#F7F5F0] shadow-md border border-[#7A121D]/40">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-3">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-200">
                      Business Card Preview
                    </p>
                    <div>
                      <p className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
                        SHAIK. NADEEM AHMED
                      </p>
                      <p className="mt-1 text-xs text-[#E3DFD6]/85">
                        Co-founder @ Nexora · Creator of HireCue · Builder
                      </p>
                    </div>
                    <div className="pt-2 space-y-1 font-mono text-[11px] text-[#ECE9E2]/85">
                      <p>{PORTFOLIO_IDENTITY.email}</p>
                      <p className="truncate max-w-[260px] text-amber-200">
                        {targetUrl}
                      </p>
                    </div>
                  </div>

                  {/* Vector QR Code Preview */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="rounded-2xl bg-[#F7F5F0] p-2.5 shadow-lg">
                      {qrSvg ? (
                        <div
                          aria-label={`Portfolio QR code pointing to ${targetUrl}`}
                          className="h-32 w-32 sm:h-36 sm:w-36 overflow-hidden rounded-lg [&>svg]:h-full [&>svg]:w-full"
                          dangerouslySetInnerHTML={{ __html: qrSvg }}
                        />
                      ) : (
                        <div className="h-32 w-32 sm:h-36 sm:w-36 animate-pulse rounded-lg bg-[#ECE9E2]" />
                      )}
                    </div>
                    <span className="mt-2 font-mono text-[10px] tracking-widest text-[#E3DFD6]/75">
                      SCAN FOR PORTFOLIO
                    </span>
                  </div>
                </div>
              </div>

              {/* URL Input + QR Color Switcher */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <label
                    htmlFor="qr-target-url"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A504B]"
                  >
                    Portfolio URL encoded in QR (paste your live domain once deployed)
                  </label>
                  <input
                    id="qr-target-url"
                    type="url"
                    value={targetUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    placeholder="https://your-portfolio-url.vercel.app"
                    className="mt-1.5 w-full rounded-xl border border-[#1A1414]/15 bg-[#ECE9E2]/70 px-3.5 py-2.5 font-mono text-base sm:text-xs text-[#1A1414] focus:border-[#7A121D] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-4">
                  <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5A504B]">
                    QR Print Ink
                  </span>
                  <div className="mt-1.5 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setQrColor("#5C0E16")}
                      className={`rounded-xl border px-3 py-2.5 font-mono text-[11px] font-semibold transition cursor-pointer ${
                        qrColor === "#5C0E16"
                          ? "border-[#7A121D] bg-[#7A121D] text-[#F7F5F0]"
                          : "border-[#1A1414]/15 bg-[#ECE9E2] text-[#1A1414]"
                      }`}
                    >
                      Crimson
                    </button>
                    <button
                      type="button"
                      onClick={() => setQrColor("#1A1414")}
                      className={`rounded-xl border px-3 py-2.5 font-mono text-[11px] font-semibold transition cursor-pointer ${
                        qrColor === "#1A1414"
                          ? "border-[#1A1414] bg-[#1A1414] text-[#F7F5F0]"
                          : "border-[#1A1414]/15 bg-[#ECE9E2] text-[#1A1414]"
                      }`}
                    >
                      Black
                    </button>
                  </div>
                </div>
              </div>

              {/* Export / Print Buttons */}
              <div className="flex flex-wrap items-center gap-3 border-t border-[#1A1414]/10 pt-5">
                <button
                  type="button"
                  onClick={downloadBusinessCardPng}
                  className="inline-flex items-center gap-2 rounded-full bg-[#7A121D] px-5 py-2.5 text-xs font-semibold text-[#F7F5F0] shadow-sm transition hover:bg-[#580B13] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Download Print Card (300 DPI PNG)
                </button>

                <button
                  type="button"
                  onClick={downloadPng}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1A1414]/20 bg-[#ECE9E2] px-4 py-2.5 text-xs font-semibold text-[#1A1414] transition hover:border-[#7A121D] hover:text-[#7A121D] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  QR PNG (1200px)
                </button>

                <button
                  type="button"
                  onClick={downloadSvg}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1A1414]/20 bg-[#ECE9E2] px-4 py-2.5 text-xs font-semibold text-[#1A1414] transition hover:border-[#7A121D] hover:text-[#7A121D] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  QR Vector (SVG)
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
