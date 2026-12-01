"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import QRCode from "qrcode";
import { Download, Printer, QrCode, X } from "lucide-react";
import { PORTFOLIO_IDENTITY } from "@/data/portfolio";

export const LIVE_PORTFOLIO_URL = "https://aman-s-portfolio-ochre.vercel.app";

export function PortfolioQrModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [qrColor, setQrColor] = useState<"#5C0E16" | "#091120">("#5C0E16");
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [qrSvg, setQrSvg] = useState<string>("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    let cancelled = false;

    const generate = async () => {
      try {
        const [pngUrl, svgMarkup] = await Promise.all([
          QRCode.toDataURL(LIVE_PORTFOLIO_URL, {
            width: 1200,
            margin: 2,
            errorCorrectionLevel: "H",
            color: { dark: qrColor, light: "#F7F5F0" },
          }),
          QRCode.toString(LIVE_PORTFOLIO_URL, {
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
        // Ignore transient QR encoding error
      }
    };

    generate();
    return () => {
      cancelled = true;
    };
  }, [qrColor]);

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
    ctx.fillText("PORTFOLIO & VENTURES", 68, 104);

    // Name
    ctx.fillStyle = "#F7F5F0";
    ctx.font = "bold 46px sans-serif";
    ctx.fillText("SHAIK. NADEEM AHMED", 68, 174);

    // Role subtitle
    ctx.fillStyle = "#ECE9E2";
    ctx.font = "500 22px sans-serif";
    ctx.fillText(
      "Co-founder @ Nexora · Creator of HireCue · Builder",
      68,
      222
    );

    // Clean identity details (no link clutter)
    ctx.fillStyle = "rgba(236, 233, 226, 0.88)";
    ctx.font = "500 20px monospace";
    ctx.fillText(`Email  : ${PORTFOLIO_IDENTITY.email}`, 68, 430);
    ctx.fillText("GitHub : @Aman-2712", 68, 470);

    // Draw high-res live QR code centered vertically on right half
    const img = new Image();
    img.onload = () => {
      ctx.fillStyle = "#F7F5F0";
      ctx.beginPath();
      ctx.roundRect(690, 155, 290, 290, 22);
      ctx.fill();
      ctx.drawImage(img, 705, 170, 260, 260);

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
          aria-label="Printable Business Card QR Code"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90dvh] overflow-y-auto rounded-3xl border border-edge-strong bg-surface text-ink shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-edge bg-rich-crimson px-5 sm:px-6 py-4 text-[#ECE6DB]">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ECE6DB] text-[#580B13]">
                  <QrCode className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-base sm:text-lg font-bold">
                    Business Card QR
                  </h3>
                  <p className="font-mono text-[10px] sm:text-[11px] text-[#C7BFB1]/85">
                    Print-ready Vector SVG, 1200px PNG &amp; 300 DPI Card
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Business Card QR"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 text-[#C7BFB1] transition hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-4 sm:p-7 space-y-5 sm:space-y-6">
              {/* Live 3.5" x 2" Business Card Preview (Clean QR only inside card) */}
              <div className="rounded-2xl bg-rich-crimson p-5 sm:p-6 text-[#ECE6DB] shadow-md border border-[#D6CFC2]/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="space-y-3 min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-200">
                      Business Card
                    </p>
                    <div>
                      <p className="font-heading text-xl sm:text-2xl font-bold tracking-tight">
                        SHAIK. NADEEM AHMED
                      </p>
                      <p className="mt-1 text-xs text-[#C7BFB1]">
                        Co-founder @ Nexora · Creator of HireCue · Builder
                      </p>
                    </div>
                    <div className="pt-2 space-y-1 font-mono text-[11px] text-[#ECE6DB]/85">
                      <p className="truncate">{PORTFOLIO_IDENTITY.email}</p>
                      <p>@Aman-2712</p>
                    </div>
                  </div>

                  {/* Live Vector QR Code Inside Card */}
                  <div className="flex items-center justify-center shrink-0">
                    <div className="rounded-2xl bg-[#F7F5F0] p-2.5 shadow-lg">
                      {qrSvg ? (
                        <div
                          aria-label="Live Portfolio QR Code"
                          className="h-32 w-32 sm:h-36 sm:w-36 overflow-hidden rounded-lg [&>svg]:h-full [&>svg]:w-full"
                          dangerouslySetInnerHTML={{ __html: qrSvg }}
                        />
                      ) : (
                        <div className="h-32 w-32 sm:h-36 sm:w-36 animate-pulse rounded-lg bg-[#ECE9E2]" />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* QR Ink Switcher + Export / Print Actions */}
              <div className="flex flex-col gap-4 border-t border-edge pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                    QR Print Ink
                  </span>
                  <div className="grid grid-cols-2 gap-2 w-full sm:w-auto sm:min-w-[230px]">
                    <button
                      type="button"
                      onClick={() => setQrColor("#5C0E16")}
                      className={`rounded-xl border px-3.5 py-2 font-mono text-[11px] font-semibold transition cursor-pointer ${
                        qrColor === "#5C0E16"
                          ? "border-crimson bg-crimson text-[#F7F5F0]"
                          : "border-edge bg-surface-raised text-ink"
                      }`}
                    >
                      Crimson
                    </button>
                    <button
                      type="button"
                      onClick={() => setQrColor("#091120")}
                      className={`rounded-xl border px-3.5 py-2 font-mono text-[11px] font-semibold transition cursor-pointer ${
                        qrColor === "#091120"
                          ? "border-[#ECE6DB]/45 bg-[#091120] text-[#ECE6DB]"
                          : "border-edge bg-surface-raised text-ink"
                      }`}
                    >
                      Midnight
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={downloadBusinessCardPng}
                    className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-xs font-semibold text-[#F7F5F0] shadow-sm transition hover:bg-crimson-deep cursor-pointer"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Download Print Card (300 DPI PNG)
                  </button>

                  <button
                    type="button"
                    onClick={downloadPng}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-edge bg-surface-raised px-4 py-2.5 text-xs font-semibold text-ink transition hover:border-crimson-bright hover:text-crimson-bright cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    QR PNG (1200px)
                  </button>

                  <button
                    type="button"
                    onClick={downloadSvg}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-edge bg-surface-raised px-4 py-2.5 text-xs font-semibold text-ink transition hover:border-crimson-bright hover:text-crimson-bright cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    QR Vector (SVG)
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
