"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";
import type { DockNavItem } from "./FloatingNavDock";

export type DarkTransitionEffect =
  | "eclipse"
  | "iris"
  | "smoke"
  | "scanline"
  | "matrix"
  | "mercury"
  | "curtain"
  | "shockwave";

export const DARK_TRANSITION_META: Record<
  DarkTransitionEffect,
  { code: string; name: string }
> = {
  eclipse: { code: "01", name: "Solar Eclipse" },
  iris: { code: "02", name: "Spotlight Iris" },
  smoke: { code: "03", name: "Obsidian Smoke" },
  scanline: { code: "04", name: "Dark Matter Cut" },
  matrix: { code: "05", name: "Silver Laser Grid" },
  mercury: { code: "06", name: "Liquid Mercury" },
  curtain: { code: "07", name: "Velvet Louvers" },
  shockwave: { code: "08", name: "Starlight Shockwave" },
};

const ROUTE_CYCLE_MAP: Record<string, DarkTransitionEffect[]> = {
  "/": ["eclipse", "curtain", "mercury"],
  "/about": ["iris", "curtain", "smoke"],
  "/skills": ["matrix", "scanline", "eclipse"],
  "/projects": ["scanline", "mercury", "shockwave"],
  "/journey": ["smoke", "curtain", "iris"],
  "/contact": ["shockwave", "mercury", "eclipse"],
};

export function pickDarkTransitionEffect(
  href: string,
  visitCountForRoute: number
): DarkTransitionEffect {
  const list = ROUTE_CYCLE_MAP[href] || [
    "eclipse",
    "iris",
    "smoke",
    "scanline",
    "matrix",
    "mercury",
    "curtain",
    "shockwave",
  ];
  return list[visitCountForRoute % list.length];
}

/* 1. Solar Eclipse / Corona Ring Wipe */
function EclipseWipe({
  origin,
  phase,
}: {
  origin: { x: number; y: number };
  phase: "filling" | "holding" | "revealing";
}) {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const maxR = Math.hypot(
    Math.max(origin.x, vw - origin.x),
    Math.max(origin.y, vh - origin.y)
  );
  const diameter = Math.ceil(maxR * 2.15);

  return (
    <>
      {/* Subtle dark ambient dim */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "revealing" ? 0 : 0.96 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="absolute inset-0 bg-black"
      />

      {/* Expanding Jet-Black Disc with Luminous Silver Corona Halo */}
      <motion.div
        initial={{ width: 24, height: 24, opacity: 1 }}
        animate={
          phase === "revealing"
            ? { width: 10, height: 10, opacity: 0 }
            : { width: diameter, height: diameter, opacity: 1 }
        }
        transition={
          phase === "revealing"
            ? { duration: 0.65, ease: [0.65, 0, 0.35, 1] }
            : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
        }
        style={{
          left: origin.x,
          top: origin.y,
          transform: "translate(-50%, -50%)",
          boxShadow:
            "0 0 42px 8px rgba(244, 247, 251, 0.62), inset 0 0 28px rgba(244, 247, 251, 0.28)",
        }}
        className="absolute rounded-full border-2 border-[#F4F7FB] bg-black"
      />

      {/* Pinpoint Silver Star Flash on Reveal */}
      {phase === "revealing" && (
        <motion.div
          initial={{ scale: 0.2, opacity: 0.95 }}
          animate={{ scale: 3.4, opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{
            left: origin.x - 16,
            top: origin.y - 16,
            width: 32,
            height: 32,
            boxShadow: "0 0 50px 16px rgba(255, 255, 255, 0.9)",
          }}
          className="absolute rounded-full bg-[#F4F7FB]"
        />
      )}
    </>
  );
}

/* 2. Spotlight Iris / Flashlight Aperture Reveal */
function IrisWipe({
  origin,
  phase,
}: {
  origin: { x: number; y: number };
  phase: "filling" | "holding" | "revealing";
}) {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const maxR = Math.ceil(
    Math.hypot(
      Math.max(origin.x, vw - origin.x),
      Math.max(origin.y, vh - origin.y)
    ) * 1.08
  );

  const holeRadius = phase === "revealing" ? maxR : 0;

  return (
    <>
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <mask id="dark-iris-aperture-mask">
            <rect width="100%" height="100%" fill="white" />
            <motion.circle
              cx={origin.x}
              cy={origin.y}
              initial={{ r: maxR }}
              animate={{ r: holeRadius }}
              transition={{
                duration: phase === "revealing" ? 0.72 : 0.78,
                ease: [0.32, 0.04, 0.2, 1],
              }}
              fill="black"
            />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="#000000"
          mask="url(#dark-iris-aperture-mask)"
        />
      </svg>

      {/* Luminous Radial Silver Iris Ring */}
      <motion.div
        initial={{
          width: maxR * 2,
          height: maxR * 2,
          opacity: 0.85,
        }}
        animate={{
          width: Math.max(8, holeRadius * 2),
          height: Math.max(8, holeRadius * 2),
          opacity: phase === "holding" ? 0.45 : phase === "revealing" ? 0 : 0.9,
        }}
        transition={{
          duration: phase === "revealing" ? 0.72 : 0.78,
          ease: [0.32, 0.04, 0.2, 1],
        }}
        style={{
          left: origin.x,
          top: origin.y,
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 38px 6px rgba(244, 247, 251, 0.45)",
        }}
        className="absolute rounded-full border border-[#F4F7FB]/80"
      />
    </>
  );
}

/* 3. Obsidian Smoke / Volumetric Fog Bleed (Three.js GLSL fbm Shader) */
const SMOKE_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const SMOKE_FRAG = `
  precision mediump float;
  varying vec2 vUv;
  uniform float u_time;
  uniform float u_progress;
  uniform float u_reveal;
  uniform vec2 u_origin;
  uniform vec2 u_res;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = p * 2.02 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = u_res.x / max(1.0, u_res.y);
    vec2 uv = vUv;
    vec2 p = vec2((uv.x - u_origin.x) * aspect, uv.y - u_origin.y);
    float dist = length(p);

    float n = fbm(uv * 3.8 + vec2(u_time * 0.35, -u_time * 0.45));
    float n2 = fbm(uv * 7.5 - vec2(u_time * 0.25, u_time * 0.3));
    float smoke = mix(n, n2, 0.42);

    float maxD = length(vec2(aspect, 1.0)) * 1.15;
    float wave = mix(-0.25, maxD, u_progress) - (smoke * 0.55);

    float density;
    if (u_reveal < 0.5) {
      density = 1.0 - smoothstep(wave - 0.18, wave + 0.12, dist);
    } else {
      float lift = (uv.y * 1.15) - (smoke * 0.42);
      float cut = mix(-0.4, 1.35, u_progress);
      density = smoothstep(cut - 0.22, cut + 0.08, lift);
    }

    float edge = smoothstep(0.08, 0.52, density) * (1.0 - smoothstep(0.62, 0.96, density));
    vec3 col = mix(vec3(0.043, 0.051, 0.071), vec3(0.58, 0.64, 0.72), edge * 0.85);
    col += vec3(0.95, 0.97, 0.99) * pow(edge, 2.0) * 0.55;

    gl_FragColor = vec4(col, clamp(density * 1.08, 0.0, 1.0));
  }
`;

function ObsidianSmokeWipe({
  origin,
  phase,
}: {
  origin: { x: number; y: number };
  phase: "filling" | "holding" | "revealing";
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef(phase);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(vw, vh, false);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      u_time: { value: 0 },
      u_progress: { value: 0 },
      u_reveal: { value: 0 },
      u_origin: {
        value: new THREE.Vector2(origin.x / Math.max(1, vw), 1 - origin.y / Math.max(1, vh)),
      },
      u_res: { value: new THREE.Vector2(vw, vh) },
    };

    const mat = new THREE.ShaderMaterial({
      vertexShader: SMOKE_VERT,
      fragmentShader: SMOKE_FRAG,
      uniforms,
      transparent: true,
      depthWrite: false,
    });
    const geom = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geom, mat);
    scene.add(mesh);

    let rafId = 0;
    const start = performance.now();
    let revealStart = 0;

    const renderLoop = (now: number) => {
      const elapsed = (now - start) / 1000;
      uniforms.u_time.value = elapsed;

      const curPhase = phaseRef.current;
      if (curPhase === "filling") {
        uniforms.u_reveal.value = 0;
        uniforms.u_progress.value = Math.min(1, elapsed / 0.82);
      } else if (curPhase === "holding") {
        uniforms.u_reveal.value = 0;
        uniforms.u_progress.value = 1;
      } else {
        if (revealStart === 0) revealStart = now;
        uniforms.u_reveal.value = 1;
        uniforms.u_progress.value = Math.min(1, (now - revealStart) / 720);
      }

      renderer?.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.cancelAnimationFrame(rafId);
      geom.dispose();
      mat.dispose();
      renderer?.dispose();
    };
  }, [origin.x, origin.y]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

/* 4. Dark Matter / Glitch RGB Scanline Cut */
const SCANLINE_ROWS = Array.from({ length: 14 }, (_, i) => i);

function ScanlineCutWipe({
  phase,
}: {
  phase: "filling" | "holding" | "revealing";
}) {
  return (
    <div className="absolute inset-0 flex flex-col">
      {SCANLINE_ROWS.map((idx) => {
        const fromLeft = idx % 2 === 0;
        const isBrightEdge = idx % 4 === 1;
        return (
          <motion.div
            key={idx}
            initial={{ scaleX: 0, x: fromLeft ? "-4%" : "4%" }}
            animate={
              phase === "revealing"
                ? { scaleX: 0, x: fromLeft ? "6%" : "-6%" }
                : { scaleX: 1, x: "0%" }
            }
            transition={{
              duration: phase === "revealing" ? 0.36 : 0.38,
              delay: idx * 0.016,
              ease: [0.65, 0, 0.35, 1],
            }}
            style={{
              transformOrigin:
                phase === "revealing"
                  ? fromLeft
                    ? "right center"
                    : "left center"
                  : fromLeft
                    ? "left center"
                    : "right center",
            }}
            className={`relative flex-1 ${
              idx % 3 === 0 ? "bg-black" : "bg-[#0B0D12]"
            }`}
          >
            {/* Subtle Horizontal Chromatic Silver Scan Seam */}
            <span
              className={`absolute inset-x-0 bottom-0 h-px ${
                isBrightEdge ? "bg-[#F4F7FB]/55" : "bg-[#94A3B8]/25"
              }`}
            />
          </motion.div>
        );
      })}
    </div>
  );
}

/* 5. Silver Laser Grid / Matrix Shutter */
const MATRIX_COLS = 8;
const MATRIX_ROWS = 6;
const MATRIX_TILES = Array.from(
  { length: MATRIX_COLS * MATRIX_ROWS },
  (_, idx) => ({
    idx,
    col: idx % MATRIX_COLS,
    row: Math.floor(idx / MATRIX_COLS),
  })
);

function MatrixShutterWipe({
  origin,
  phase,
}: {
  origin: { x: number; y: number };
  phase: "filling" | "holding" | "revealing";
}) {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const normOx = origin.x / Math.max(1, vw);
  const normOy = origin.y / Math.max(1, vh);

  return (
    <div
      style={{
        perspective: 1100,
        gridTemplateColumns: `repeat(${MATRIX_COLS}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${MATRIX_ROWS}, minmax(0, 1fr))`,
      }}
      className="absolute inset-0 grid"
    >
      {/* Flash 1px architectural silver laser grid lines */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "revealing" ? 0 : 1 }}
        transition={{ duration: 0.28 }}
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_right,rgba(244,247,251,0.18)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,247,251,0.18)_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      {MATRIX_TILES.map(({ idx, col, row }) => {
        const cx = (col + 0.5) / MATRIX_COLS;
        const cy = (row + 0.5) / MATRIX_ROWS;
        const dist = Math.hypot(cx - normOx, cy - normOy);
        const delay = dist * 0.24;

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.72, rotateX: 84 }}
            animate={
              phase === "revealing"
                ? { opacity: 0, scale: 0.72, rotateX: -84 }
                : { opacity: 1, scale: 1, rotateX: 0 }
            }
            transition={{
              duration: 0.34,
              delay,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="border border-white/10 bg-[#050608]"
          />
        );
      })}
    </div>
  );
}

/* 6. Liquid Mercury / Chrome Blob Morph */
function LiquidMercuryWipe({
  item,
  origin,
  phase,
}: {
  item: DockNavItem;
  origin: { x: number; y: number };
  phase: "filling" | "holding" | "revealing";
}) {
  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const maxDist = Math.hypot(
    Math.max(origin.x, vw - origin.x),
    Math.max(origin.y, vh - origin.y)
  );
  const fillScale = Math.max(36, Math.ceil((maxDist * 2.45) / 104));

  const curtainClip =
    phase === "revealing"
      ? "polygon(0% 100%, 0% 100%, 0% 100%, 0% 100%)"
      : "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

  return (
    <motion.div
      initial={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
      animate={{ clipPath: curtainClip }}
      transition={{ duration: 0.85, ease: [0.45, 0, 0.2, 1] }}
      className="absolute inset-0 overflow-hidden"
    >
      <svg className="absolute h-0 w-0" aria-hidden="true">
        <defs>
          <filter
            id="dark-mercury-chrome"
            x="-30%"
            y="-30%"
            width="160%"
            height="160%"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.011 0.017"
              numOctaves={3}
              seed={item.id.length * 23}
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale={34}
              xChannelSelector="R"
              yChannelSelector="G"
              result="morphed"
            />
            <feGaussianBlur in="morphed" stdDeviation="3" result="blur" />
            <feSpecularLighting
              in="blur"
              surfaceScale="4"
              specularConstant="1.4"
              specularExponent="26"
              lightingColor="#F4F7FB"
              result="spec"
            >
              <fePointLight x={origin.x} y={origin.y} z="180" />
            </feSpecularLighting>
            <feComposite
              in="spec"
              in2="morphed"
              operator="in"
              result="specMasked"
            />
            <feMerge>
              <feMergeNode in="morphed" />
              <feMergeNode in="specMasked" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Chrome Silver Outer Morph Rim */}
      <motion.div
        initial={{ scale: 0.14, borderRadius: "48%" }}
        animate={{ scale: fillScale, borderRadius: "36%" }}
        transition={{ duration: 0.82, ease: [0.42, 0, 0.25, 1] }}
        style={{
          left: origin.x - 56,
          top: origin.y - 56,
          width: 112,
          height: 112,
          backgroundColor: "#E2E8F0",
          filter: "url(#dark-mercury-chrome)",
        }}
        className="absolute origin-center"
      />

      {/* Core Dark Obsidian Mercury Wave */}
      <motion.div
        initial={{ scale: 0.14, borderRadius: "48%" }}
        animate={{ scale: fillScale, borderRadius: "40%" }}
        transition={{ duration: 0.88, delay: 0.07, ease: [0.42, 0, 0.25, 1] }}
        style={{
          left: origin.x - 52,
          top: origin.y - 52,
          width: 104,
          height: 104,
          backgroundColor: "#050608",
          filter: "url(#dark-mercury-chrome)",
        }}
        className="absolute origin-center"
      />
    </motion.div>
  );
}

/* 7. 3D Velvet Curtain / Venetian Blinds */
const VENETIAN_SLATS = Array.from({ length: 8 }, (_, i) => i);

function VenetianSlatsWipe({
  phase,
}: {
  phase: "filling" | "holding" | "revealing";
}) {
  return (
    <div
      style={{ perspective: 1300 }}
      className="absolute inset-0 flex items-stretch"
    >
      {VENETIAN_SLATS.map((idx) => (
        <motion.div
          key={idx}
          initial={{ rotateY: 92, opacity: 0.4 }}
          animate={
            phase === "revealing"
              ? { rotateY: -92, opacity: 0 }
              : { rotateY: 0, opacity: 1 }
          }
          transition={{
            duration: 0.48,
            delay: idx * 0.042,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex-1 border-x border-white/10 bg-[#0B0D12] shadow-[inset_0_0_24px_rgba(0,0,0,0.9)]"
        />
      ))}
    </div>
  );
}

/* 8. Starlight / Constellation Shockwave (Canvas Particle Ring Wipe) */
interface ShockDot {
  angle: number;
  speed: number;
  size: number;
  alpha: number;
}

function ShockwaveCanvasWipe({
  origin,
  phase,
}: {
  origin: { x: number; y: number };
  phase: "filling" | "holding" | "revealing";
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef(phase);
  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const maxR = Math.hypot(
      Math.max(origin.x, vw - origin.x),
      Math.max(origin.y, vh - origin.y)
    );

    const dots: ShockDot[] = Array.from({ length: 108 }, (_, i) => ({
      angle: (i / 108) * Math.PI * 2 + (Math.random() - 0.5) * 0.09,
      speed: 0.88 + Math.random() * 0.24,
      size: 1.4 + Math.random() * 2.2,
      alpha: 0.55 + Math.random() * 0.45,
    }));

    let ringR = 0;
    let curtainAlpha = 1;
    let rafId = 0;
    const start = performance.now();
    let revealStart = 0;

    const tick = (now: number) => {
      ctx.clearRect(0, 0, vw, vh);
      const curPhase = phaseRef.current;
      const elapsed = (now - start) / 1000;

      if (curPhase === "filling") {
        const t = Math.min(1, elapsed / 0.85);
        const eased = 1 - Math.pow(1 - t, 3);
        ringR = eased * maxR * 1.05;
        curtainAlpha = Math.min(0.96, t * 1.15);
      } else if (curPhase === "holding") {
        ringR = maxR * 1.05;
        curtainAlpha = 0.98;
      } else {
        if (revealStart === 0) revealStart = now;
        const rt = Math.min(1, (now - revealStart) / 700);
        ringR = maxR * (1.05 + rt * 0.45);
        curtainAlpha = Math.max(0, 1 - rt * 1.25);
      }

      // Draw expanding #000000 veil behind the shockwave
      if (curtainAlpha > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(origin.x, origin.y, ringR, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 0, 0, ${curtainAlpha.toFixed(3)})`;
        ctx.fill();
        ctx.restore();
      }

      // Outer luminous silver shockwave ring
      if (curtainAlpha > 0.04) {
        ctx.strokeStyle = `rgba(244, 247, 251, ${(0.45 * curtainAlpha).toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(origin.x, origin.y, ringR, 0, Math.PI * 2);
        ctx.stroke();

        // Micro constellation nodes riding the shockwave perimeter
        const pts: { x: number; y: number }[] = [];
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          const pr = ringR * d.speed;
          const x = origin.x + Math.cos(d.angle) * pr;
          const y = origin.y + Math.sin(d.angle) * pr;
          pts.push({ x, y });

          ctx.fillStyle = `rgba(244, 247, 251, ${(d.alpha * curtainAlpha).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, d.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // Faint constellation tethers between neighboring ring dots
        ctx.strokeStyle = `rgba(211, 220, 232, ${(0.28 * curtainAlpha).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i];
          const b = pts[(i + 1) % pts.length];
          if (Math.hypot(a.x - b.x, a.y - b.y) < 110) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
        }
        ctx.stroke();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [origin.x, origin.y]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}

export function DarkRouteTransitionLayer({
  item,
  origin,
  phase,
  effect,
}: {
  item: DockNavItem;
  origin: { x: number; y: number };
  phase: "filling" | "holding" | "revealing";
  effect: DarkTransitionEffect;
}) {
  const Icon = item.icon;
  const meta = DARK_TRANSITION_META[effect];

  return (
    <div
      data-dark-transition={effect}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
    >
      {effect === "eclipse" && <EclipseWipe origin={origin} phase={phase} />}
      {effect === "iris" && <IrisWipe origin={origin} phase={phase} />}
      {effect === "smoke" && (
        <ObsidianSmokeWipe origin={origin} phase={phase} />
      )}
      {effect === "scanline" && <ScanlineCutWipe phase={phase} />}
      {effect === "matrix" && (
        <MatrixShutterWipe origin={origin} phase={phase} />
      )}
      {effect === "mercury" && (
        <LiquidMercuryWipe item={item} origin={origin} phase={phase} />
      )}
      {effect === "curtain" && <VenetianSlatsWipe phase={phase} />}
      {effect === "shockwave" && (
        <ShockwaveCanvasWipe origin={origin} phase={phase} />
      )}

      {/* Centered Route & Effect Label */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{
          opacity: phase === "revealing" ? 0 : 1,
          y: phase === "revealing" ? -12 : 0,
        }}
        transition={{ duration: 0.34, delay: phase === "filling" ? 0.24 : 0 }}
        className="relative z-20 flex h-full w-full items-center justify-center text-[#F4F7FB]"
      >
        <div className="flex flex-col items-center gap-2.5 text-center px-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/25 bg-black/75 shadow-[0_0_32px_rgba(244,247,251,0.22)] backdrop-blur-md">
            <Icon className="h-6 w-6 text-[#F4F7FB]" />
          </div>
          <span className="font-heading text-2xl sm:text-3xl font-bold tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
            {item.label}
          </span>
          <span className="rounded-full border border-white/20 bg-black/75 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C4CEDB]">
            {meta.code} · {meta.name}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
