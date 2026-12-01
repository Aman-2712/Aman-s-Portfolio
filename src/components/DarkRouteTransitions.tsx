"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";
import type { DockNavItem } from "./FloatingNavDock";

export type DarkTransitionEffect = "smoke";

export const DARK_SMOKE_TIMING = {
  swapAt: 540,
  revealAt: 700,
  doneAt: 1360,
} as const;

/* Volumetric Obsidian Smoke Shader (Pure Black + Silver Cloud Highlight) */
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
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float aspect = u_res.x / max(1.0, u_res.y);
    vec2 uv = vUv;
    vec2 p = vec2((uv.x - u_origin.x) * aspect, uv.y - u_origin.y);
    float dist = length(p);

    // Compute exact farthest corner from click origin so 100% viewport seals cleanly
    float d0 = length(vec2((0.0 - u_origin.x) * aspect, 0.0 - u_origin.y));
    float d1 = length(vec2((1.0 - u_origin.x) * aspect, 0.0 - u_origin.y));
    float d2 = length(vec2((0.0 - u_origin.x) * aspect, 1.0 - u_origin.y));
    float d3 = length(vec2((1.0 - u_origin.x) * aspect, 1.0 - u_origin.y));
    float maxCornerDist = max(max(d0, d1), max(d2, d3));

    // Domain-warped organic smoke plumes
    vec2 warp = vec2(
      fbm(uv * 2.8 + vec2(u_time * 0.28, -u_time * 0.34)),
      fbm(uv * 2.8 + vec2(-u_time * 0.24, u_time * 0.31) + 5.2)
    );
    float billow = fbm(uv * 3.6 + warp * 1.15 + vec2(0.0, -u_time * 0.42));
    float detail = fbm(uv * 8.2 - warp * 0.8 + vec2(u_time * 0.22, u_time * 0.18));
    float smoke = mix(billow, detail, 0.36);

    float density;
    if (u_reveal < 0.5) {
      float waveEnd = maxCornerDist + 0.88;
      float wave = mix(-0.28, waveEnd, u_progress) - (smoke * 0.62);
      density = 1.0 - smoothstep(wave - 0.18, wave + 0.10, dist);
    } else {
      float lift = (uv.y * 1.16) - (smoke * 0.46);
      float cut = mix(-0.48, 1.42, u_progress);
      density = smoothstep(cut - 0.24, cut + 0.09, lift);
    }

    float edge = smoothstep(0.05, 0.46, density) * (1.0 - smoothstep(0.58, 0.96, density));
    vec3 obsidianCore = vec3(0.020, 0.024, 0.032);
    vec3 silverMist = vec3(0.56, 0.63, 0.72);
    vec3 cloudRim = vec3(0.957, 0.969, 0.984);

    vec3 col = mix(obsidianCore, silverMist, edge * 0.88);
    col += cloudRim * pow(edge, 1.85) * 0.62;

    gl_FragColor = vec4(col, clamp(density * 1.12, 0.0, 1.0));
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
  const fallbackRef = useRef<HTMLDivElement | null>(null);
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
      if (fallbackRef.current) {
        fallbackRef.current.style.display = "none";
      }
    } catch {
      if (fallbackRef.current) {
        fallbackRef.current.style.display = "block";
      }
      return;
    }

    const getViewport = () => ({
      vw: Math.max(1, window.innerWidth),
      vh: Math.max(1, window.innerHeight),
    });

    const initial = getViewport();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(initial.vw, initial.vh, false);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const uniforms = {
      u_time: { value: 0 },
      u_progress: { value: 0 },
      u_reveal: { value: 0 },
      u_origin: {
        value: new THREE.Vector2(
          origin.x / initial.vw,
          1 - origin.y / initial.vh
        ),
      },
      u_res: { value: new THREE.Vector2(initial.vw, initial.vh) },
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

    const handleResize = () => {
      if (!renderer) return;
      const { vw, vh } = getViewport();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(vw, vh, false);
      uniforms.u_res.value.set(vw, vh);
      uniforms.u_origin.value.set(origin.x / vw, 1 - origin.y / vh);
    };

    window.addEventListener("resize", handleResize);

    const fillSec = DARK_SMOKE_TIMING.swapAt / 1000;
    const revealMs = DARK_SMOKE_TIMING.doneAt - DARK_SMOKE_TIMING.revealAt;

    let rafId = 0;
    const start = performance.now();
    let revealStart = 0;

    const renderLoop = (now: number) => {
      const elapsedSec = (now - start) / 1000;
      uniforms.u_time.value = elapsedSec;

      const curPhase = phaseRef.current;
      if (curPhase === "filling") {
        const linear = Math.min(1, elapsedSec / fillSec);
        uniforms.u_reveal.value = 0;
        uniforms.u_progress.value = 1 - Math.pow(1 - linear, 2.2);
      } else if (curPhase === "holding") {
        uniforms.u_reveal.value = 0;
        uniforms.u_progress.value = 1;
      } else {
        if (revealStart === 0) revealStart = now;
        const t = Math.min(1, (now - revealStart) / Math.max(1, revealMs));
        uniforms.u_reveal.value = 1;
        uniforms.u_progress.value = t * t * (3 - 2 * t);
      }

      renderer?.render(scene, camera);
      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.cancelAnimationFrame(rafId);
      geom.dispose();
      mat.dispose();
      renderer?.dispose();
    };
  }, [origin.x, origin.y]);

  return (
    <>
      <motion.div
        ref={fallbackRef}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === "revealing" ? 0 : 0.98 }}
        transition={{ duration: 0.48, ease: [0.32, 0.04, 0.2, 1] }}
        style={{
          background: `radial-gradient(circle at ${origin.x}px ${origin.y}px, #0B0D12 0%, #050608 42%, #000000 100%)`,
        }}
        className="absolute inset-0"
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-10 h-full w-full"
        aria-hidden="true"
      />
    </>
  );
}

export function DarkRouteTransitionLayer({
  item,
  origin,
  phase,
}: {
  item: DockNavItem;
  origin: { x: number; y: number };
  phase: "filling" | "holding" | "revealing";
}) {
  const Icon = item.icon;

  return (
    <div
      data-dark-transition="smoke"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
    >
      <ObsidianSmokeWipe origin={origin} phase={phase} />

      {/* Minimal Centered Glass Route Emblem & Title */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.96 }}
        animate={
          phase === "revealing"
            ? { opacity: 0, y: -10, scale: 0.98 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        transition={{
          duration: phase === "revealing" ? 0.3 : 0.34,
          delay: phase === "filling" ? 0.16 : 0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 z-20 flex items-center justify-center text-[#F4F7FB]"
      >
        <div className="flex flex-col items-center gap-3 px-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F4F7FB]/22 bg-black/80 shadow-[0_0_32px_rgba(244,247,251,0.18)] backdrop-blur-md">
            <Icon className="h-6 w-6 text-[#F4F7FB]" />
          </div>
          <span className="font-heading text-2xl sm:text-3xl font-bold tracking-tight drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
            {item.label}
          </span>
        </div>
      </motion.div>
    </div>
  );
}
