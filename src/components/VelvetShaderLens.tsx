"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const VERTEX_SHADER = `
  attribute vec2 a_position;
  varying vec2 v_uv;
  void main() {
    v_uv = a_position * 0.5 + 0.5;
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

/**
 * Fragment shader creating an optical cursor Shader Lens that:
 * 1. Warps coordinates smoothly around the cursor with liquid refraction + velocity wake
 * 2. Reveals a hidden plush Rich Velvet silk & hidden geometric grid field only inside the lens
 * 3. Keeps contrast balanced over the warm #ECE9E2 canvas so transparent form text stays crisp
 */
const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 v_uv;
  uniform vec2 u_resolution;
  uniform vec2 u_mouse;
  uniform vec2 u_velocity;
  uniform float u_hover;
  uniform float u_time;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 px = vec2(v_uv.x * u_resolution.x, (1.0 - v_uv.y) * u_resolution.y);
    float minDim = min(u_resolution.x, u_resolution.y);

    // Distance from cursor in pixels + liquid domain-warped organic lens rim
    vec2 delta = px - u_mouse;
    float dist = length(delta);

    float speed = clamp(length(u_velocity), 0.0, 38.0);
    vec2 dir = dist > 0.001 ? delta / dist : vec2(0.0);

    // Liquid turbulence along lens edge
    float edgeNoise = fbm(px * 0.012 + vec2(u_time * 0.45, -u_time * 0.35));
    float baseRadius = clamp(minDim * 0.34, 115.0, 195.0);
    float distortedRadius = baseRadius + (edgeNoise - 0.5) * (28.0 + speed * 0.85);

    // Directional trail wake stretch
    float wake = dot(delta, -normalize(u_velocity + vec2(0.0001))) * clamp(speed * 0.025, 0.0, 0.45);
    float lensDist = dist - wake * 18.0;

    // Smooth optical lens mask (1 inside lens -> 0 outside)
    float lensMask = 1.0 - smoothstep(distortedRadius - 38.0, distortedRadius + 24.0, lensDist);
    lensMask *= u_hover;

    if (lensMask < 0.002) {
      gl_FragColor = vec4(0.0);
      return;
    }

    // Optical refraction pinch inside the lens
    float bulge = smoothstep(distortedRadius, 0.0, dist);
    vec2 refractedPx = px - dir * (bulge * 26.0 + (edgeNoise - 0.5) * 14.0) + u_velocity * 0.28;

    // Rich crushed Velvet fabric wave pattern (deep burgundy -> plush rose-velvet sheen)
    vec2 velvetUv = refractedPx * 0.009;
    float fold1 = fbm(velvetUv + vec2(u_time * 0.22, u_time * 0.16));
    float fold2 = fbm(velvetUv * 1.9 - vec2(fold1 * 1.35, u_time * 0.28));
    float silkSheen = pow(clamp(1.0 - abs(fold1 - fold2) * 2.4, 0.0, 1.0), 2.2);

    // Hidden architectural coordinates + constellation lines revealed ONLY inside the lens
    vec2 gridCell = abs(fract(refractedPx / 32.0 - 0.5) - 0.5) / 0.06;
    float hiddenGrid = 1.0 - min(min(gridCell.x, gridCell.y), 1.0);
    float ringWave = 0.5 + 0.5 * sin(dist * 0.08 - u_time * 2.2 + fold1 * 4.0);
    float innerFilament = smoothstep(0.86, 1.0, ringWave) * (1.0 - bulge * 0.35);

    // Plush Velvet Palette (#380512 deep crushed velvet -> #731026 -> #A61C3A -> #C94D65 silk highlight)
    vec3 deepVelvet = vec3(0.22, 0.024, 0.071);
    vec3 richVelvet = vec3(0.451, 0.063, 0.149);
    vec3 wineSilk   = vec3(0.651, 0.110, 0.227);
    vec3 goldTint   = vec3(0.95, 0.78, 0.56);

    vec3 col = mix(deepVelvet, richVelvet, fold1);
    col = mix(col, wineSilk, silkSheen * 0.65);
    col += goldTint * (innerFilament * 0.16 + hiddenGrid * 0.14);

    // Optical glass chromatic rim highlight around lens edge
    float rim = smoothstep(distortedRadius - 18.0, distortedRadius - 2.0, lensDist) *
                (1.0 - smoothstep(distortedRadius - 2.0, distortedRadius + 16.0, lensDist));
    col += wineSilk * rim * 0.45;

    // Keep alpha rich and velvety (~0.38–0.50) so hidden velvet patterns reveal vividly
    // while transparent input text above stays crisp and readable
    float alpha = lensMask * (0.28 + 0.18 * bulge + 0.14 * rim + hiddenGrid * 0.08);
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.56));
  }
`;

export function VelvetShaderLens({
  active,
  pointerRef,
}: {
  active: boolean;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const prefersReduced = Boolean(useReducedMotion());
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const activeRef = useRef(active);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  // Fallback motion values if WebGL is unavailable
  const fx = useMotionValue(-300);
  const fy = useMotionValue(-300);
  const sx = useSpring(fx, { stiffness: 220, damping: 24 });
  const sy = useSpring(fy, { stiffness: 220, damping: 24 });

  useEffect(() => {
    if (prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: true,
      premultipliedAlpha: false,
    });

    if (!gl) {
      queueMicrotask(() => setWebglReady(false));
      return;
    }

    const compile = (type: number, source: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      queueMicrotask(() => setWebglReady(false));
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      queueMicrotask(() => setWebglReady(false));
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      queueMicrotask(() => setWebglReady(false));
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, "u_resolution");
    const uMouse = gl.getUniformLocation(program, "u_mouse");
    const uVel = gl.getUniformLocation(program, "u_velocity");
    const uHover = gl.getUniformLocation(program, "u_hover");
    const uTime = gl.getUniformLocation(program, "u_time");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let rafId = 0;
    let width = 1;
    let height = 1;
    let curX = 200;
    let curY = 200;
    let velX = 0;
    let velY = 0;
    let hoverMix = 0;
    const startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, parent.clientWidth);
      height = Math.max(1, parent.clientHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const render = (now: number) => {
      const targetX = pointerRef.current.x;
      const targetY = pointerRef.current.y;
      const dx = (targetX - curX) * 0.22;
      const dy = (targetY - curY) * 0.22;
      velX = velX * 0.72 + dx * 0.65;
      velY = velY * 0.72 + dy * 0.65;
      curX += dx;
      curY += dy;

      const targetHover = activeRef.current ? 1 : 0;
      hoverMix += (targetHover - hoverMix) * 0.14;

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      if (hoverMix > 0.005) {
        gl.uniform2f(uRes, width, height);
        gl.uniform2f(uMouse, curX, curY);
        gl.uniform2f(uVel, velX, velY);
        gl.uniform1f(uHover, hoverMix);
        gl.uniform1f(uTime, (now - startTime) * 0.001);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    const onContextLost = (ev: Event) => {
      ev.preventDefault();
      setWebglReady(false);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      if (buffer) gl.deleteBuffer(buffer);
    };
  }, [prefersReduced, pointerRef]);

  // Keep SVG fallback synced if WebGL context isn't active
  useEffect(() => {
    if (webglReady || prefersReduced) return;
    let raf = 0;
    const sync = () => {
      fx.set(pointerRef.current.x);
      fy.set(pointerRef.current.y);
      raf = window.requestAnimationFrame(sync);
    };
    raf = window.requestAnimationFrame(sync);
    return () => window.cancelAnimationFrame(raf);
  }, [webglReady, prefersReduced, pointerRef, fx, fy]);

  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      data-velvet-lens={active ? "active" : "idle"}
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Hidden subtle blueprint pattern revealed inside the Velvet Shader Lens */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 25%, rgba(122,18,38,0.10), transparent 55%), radial-gradient(circle at 80% 75%, rgba(74,9,24,0.12), transparent 55%)",
        }}
      />

      {webglReady ? (
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          aria-hidden="true"
        />
      ) : (
        <motion.div
          style={{
            x: sx,
            y: sy,
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(circle, rgba(115,16,38,0.44) 0%, rgba(74,9,24,0.28) 46%, transparent 72%)",
          }}
          className={`absolute left-0 top-0 h-72 w-72 rounded-full blur-md transition-opacity duration-300 ${
            active ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
