"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { useSite } from "@/components/providers/SiteProviders";

export type OrbMode = "focus" | "breath" | "agent";

const ORB_MODES: { id: OrbMode; label: string; hz: string; summary: string }[] = [
  { id: "focus", label: "Deep Focus", hz: "0.23 Hz", summary: "Calm sustained coherence" },
  { id: "breath", label: "10 Hz Breath", hz: "10.0 Hz", summary: "OpenFOCI diaphragmatic DSP" },
  { id: "agent", label: "Agent Burst", hz: "3.33 Hz", summary: "~300ms Jev + Bedrock sync" },
];

const VERT_SRC = `#version 300 es
precision mediump float;
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision mediump float;
in vec2 v_uv;
out vec4 outColor;

uniform float u_time;
uniform vec2 u_res;
uniform vec2 u_pointer;
uniform float u_mode;     // 0 = focus, 1 = breath, 2 = agent
uniform float u_light;    // 0 = dark ember wood, 1 = light warm sand
uniform float u_quality;  // 0 = mobile/low-power analytic, 1 = desktop 22-step raymarch

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i + vec3(0.0, 0.0, 0.0)), hash(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z
  );
}

// 2-octave fast noise for mobile / low-power analytic tier
float fbm2(vec3 p) {
  return 0.65 * noise(p) + 0.35 * noise(p * 2.07 + 1.3);
}

// 3-octave noise for desktop raymarch tier
float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p *= 2.03;
    a *= 0.5;
  }
  return v;
}

float mapSphere(vec3 p, float speed, float amp, float breath) {
  float d = length(p) - (0.94 + breath);
  float disp = fbm3(p * 2.25 + vec3(u_time * speed * 0.28, -u_time * 0.2, 0.0));
  return d + (disp - 0.5) * amp;
}

vec3 calcNormal(vec3 p, float speed, float amp, float breath) {
  vec2 e = vec2(0.012, 0.0);
  return normalize(vec3(
    mapSphere(p + e.xyy, speed, amp, breath) - mapSphere(p - e.xyy, speed, amp, breath),
    mapSphere(p + e.yxy, speed, amp, breath) - mapSphere(p - e.yxy, speed, amp, breath),
    mapSphere(p + e.yyx, speed, amp, breath) - mapSphere(p - e.yyx, speed, amp, breath)
  ));
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);

  vec3 bgDark = vec3(0.114, 0.082, 0.071);   // #1d1512
  vec3 bgLight = vec3(0.957, 0.925, 0.878);  // #f4ece0
  vec3 baseBg = mix(bgDark, bgLight, u_light);

  // Subtle concentric telemetry ring in background
  float ring = smoothstep(0.012, 0.0, abs(length(uv) - 0.56));
  vec3 ringCol = mix(vec3(0.36, 0.25, 0.20), vec3(0.75, 0.66, 0.56), u_light);
  vec3 col = mix(baseBg, ringCol, ring * 0.45);

  vec3 ro = vec3(u_pointer.x * 0.35, u_pointer.y * 0.35, 3.45);
  vec3 ww = normalize(-ro);
  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));
  vec3 vv = cross(uu, ww);
  vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.55 * ww);

  // Analytic bounding-sphere early exit (r = 1.15)
  float b = dot(ro, rd);
  float c = dot(ro, ro) - (1.15 * 1.15);
  float disc = b * b - c;
  if (disc < 0.0) {
    outColor = vec4(col, 1.0);
    return;
  }

  float sqrtDisc = sqrt(disc);
  float tNear = max(0.0, -b - sqrtDisc);
  float tFar = -b + sqrtDisc;

  float speed = u_mode < 0.5 ? 0.65 : (u_mode < 1.5 ? 1.45 : 2.15);
  float amp = u_mode < 0.5 ? 0.065 : (u_mode < 1.5 ? 0.115 : 0.145);
  float breath = sin(u_time * speed) * 0.035;

  float hit = -1.0;
  vec3 pos = vec3(0.0);
  vec3 n = vec3(0.0, 0.0, 1.0);
  float bands = 0.5;

  if (u_quality < 0.5) {
    // Mobile / low-power tier: pure analytic sphere intersection + 2-octave procedural shading
    float r = 0.94 + breath;
    float cInner = dot(ro, ro) - r * r;
    float dInner = b * b - cInner;
    if (dInner >= 0.0) {
      hit = max(0.0, -b - sqrt(dInner));
      pos = ro + rd * hit;
      vec3 baseN = normalize(pos);
      float flow = fbm2(baseN * 2.4 + vec3(u_time * speed * 0.25, -u_time * 0.18, 0.0));
      n = normalize(baseN + vec3(flow - 0.5) * (amp * 2.1));
      bands = 0.5 + 0.5 * sin(pos.y * 10.0 - u_time * 1.6 + flow * 3.0);
    }
  } else {
    // Desktop tier: start at analytic tNear, max 22 steps with 3-octave FBM
    float t = tNear;
    for (int i = 0; i < 22; i++) {
      vec3 p = ro + rd * t;
      float d = mapSphere(p, speed, amp, breath);
      if (d < 0.004) {
        hit = t;
        pos = p;
        break;
      }
      if (t > tFar) break;
      t += d * 0.85;
    }
    if (hit > 0.0) {
      n = calcNormal(pos, speed, amp, breath);
      bands = 0.5 + 0.5 * sin(pos.y * 12.0 - u_time * 1.8 + fbm2(pos * 3.0) * 3.2);
    }
  }

  if (hit > 0.0) {
    vec3 lightDir = normalize(vec3(0.65, 0.75, 0.85));
    float diff = clamp(dot(n, lightDir), 0.0, 1.0);
    float fres = pow(1.0 - clamp(dot(n, -rd), 0.0, 1.0), 2.6);

    if (u_light < 0.5) {
      // Ember Wood molten vermilion + amber + seafoam teal fresnel
      vec3 core = vec3(0.16, 0.09, 0.07);
      vec3 flame = vec3(1.0, 0.325, 0.102);   // #ff531a
      vec3 amber = vec3(1.0, 0.702, 0.278);   // #ffb347
      vec3 teal = vec3(0.176, 0.831, 0.749);  // #2dd4bf
      vec3 rimCol = u_mode > 1.5 ? teal : mix(flame, amber, bands);
      col = core + flame * diff * 0.52 + rimCol * fres * 1.15;
    } else {
      // Warm Sand sculptural terracotta + ink contour lines
      vec3 stone = vec3(0.88, 0.80, 0.70);
      vec3 terracotta = vec3(0.80, 0.24, 0.06); // #cc3d10
      vec3 tealInk = vec3(0.055, 0.42, 0.38);   // #0e6b62
      float contour = smoothstep(0.06, 0.0, abs(fract(pos.y * 5.0 + bands * 0.25) - 0.5));
      vec3 rim = u_mode > 1.5 ? tealInk : terracotta;
      col = stone * (0.45 + 0.55 * diff) + rim * fres * 0.65;
      col = mix(col, vec3(0.14, 0.11, 0.09), contour * 0.28);
    }
  }

  outColor = vec4(col, 1.0);
}`;

function compileShader(gl: WebGL2RenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function MindOrbCanvas() {
  const { theme } = useSite();
  const shouldReduce = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawNowRef = useRef<(() => void) | null>(null);

  const [mode, setMode] = useState<OrbMode>("breath");
  const [webglReady, setWebglReady] = useState(true);
  const [qualityTier, setQualityTier] = useState<"high" | "low">("high");

  const stateRef = useRef({
    mode: 1,
    light: theme === "light" ? 1 : 0,
    quality: 1,
    px: 0,
    py: 0,
    tx: 0,
    ty: 0,
  });

  // Sync mode/theme into refs without recompiling WebGL shaders
  useEffect(() => {
    stateRef.current.mode = mode === "focus" ? 0 : mode === "breath" ? 1 : 2;
    drawNowRef.current?.();
  }, [mode]);

  useEffect(() => {
    stateRef.current.light = theme === "light" ? 1 : 0;
    drawNowRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const isMobileOrCoarse =
      window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 768;
    stateRef.current.quality = isMobileOrCoarse ? 0 : 1;
    setQualityTier(isMobileOrCoarse ? "low" : "high");

    const gl = canvas.getContext("webgl2", {
      antialias: !isMobileOrCoarse,
      alpha: false,
      powerPreference: "low-power",
      preserveDrawingBuffer: false,
    });
    if (!gl) {
      setWebglReady(false);
      return;
    }

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) {
      setWebglReady(false);
      return;
    }

    const prog = gl.createProgram();
    if (!prog) {
      setWebglReady(false);
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setWebglReady(false);
      return;
    }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const locPos = gl.getAttribLocation(prog, "a_pos");
    const locTime = gl.getUniformLocation(prog, "u_time");
    const locRes = gl.getUniformLocation(prog, "u_res");
    const locPtr = gl.getUniformLocation(prog, "u_pointer");
    const locMode = gl.getUniformLocation(prog, "u_mode");
    const locLight = gl.getUniformLocation(prog, "u_light");
    const locQuality = gl.getUniformLocation(prog, "u_quality");

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const maxDpr = stateRef.current.quality < 0.5 ? 1.0 : 1.5;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const w = Math.max(160, Math.floor(rect.width * dpr));
      const h = Math.max(160, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let rafId = 0;
    let isVisible = true;
    let isScrolling = false;
    let scrollTimer: number | null = null;
    let lastDraw = 0;
    let slowFrames = 0;
    const start = performance.now();

    const drawFrame = (now: number) => {
      const st = stateRef.current;
      st.px += (st.tx - st.px) * 0.08;
      st.py += (st.ty - st.py) * 0.08;

      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

      const elapsed = shouldReduce ? 1.4 : (now - start) * 0.001;
      gl.uniform1f(locTime, elapsed);
      gl.uniform2f(locRes, canvas.width, canvas.height);
      gl.uniform2f(locPtr, st.px, st.py);
      gl.uniform1f(locMode, st.mode);
      gl.uniform1f(locLight, st.light);
      gl.uniform1f(locQuality, st.quality);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    drawNowRef.current = () => {
      if (isScrolling) return;
      drawFrame(performance.now());
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden || isScrolling) {
        rafId = 0;
        return;
      }

      const targetInterval = stateRef.current.quality < 0.5 ? 36 : 16; // ~27 FPS mobile, 60 FPS desktop
      if (lastDraw === 0 || now - lastDraw >= targetInterval) {
        const delta = lastDraw === 0 ? 16 : now - lastDraw;
        if (stateRef.current.quality > 0.5 && delta > 28 && !shouldReduce) {
          slowFrames += 1;
          if (slowFrames >= 6) {
            stateRef.current.quality = 0;
            setQualityTier("low");
            resize();
          }
        } else if (slowFrames > 0) {
          slowFrames = 0;
        }

        drawFrame(now);
        lastDraw = now;
      }

      if (!shouldReduce) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (isScrolling || !isVisible || document.hidden) return;
      if (shouldReduce) {
        drawFrame(performance.now());
      } else if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    // Pause rAF cleanly during active scroll so touch scrolling gets 100% GPU priority
    const onScroll = () => {
      isScrolling = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (scrollTimer !== null) {
        window.clearTimeout(scrollTimer);
      }
      scrollTimer = window.setTimeout(() => {
        isScrolling = false;
        lastDraw = 0;
        startLoop();
      }, 160);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) startLoop();
        else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onVisibility = () => {
      if (!document.hidden && isVisible) startLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    startLoop();

    return () => {
      drawNowRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      if (scrollTimer !== null) window.clearTimeout(scrollTimer);
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [shouldReduce]);

  const activeMeta = ORB_MODES.find((m) => m.id === mode) ?? ORB_MODES[1];

  return (
    <div
      data-orb-tier={qualityTier}
      className="bg-[var(--surface)] flex flex-col justify-between h-full"
    >
      <div className="px-4 py-2.5 pr-16 sm:pr-28 border-b border-[var(--grid)] bg-[var(--inset)] flex items-center justify-between gap-2">
        <span className="font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--flame)]">
          OPENFOCI // MIND ORB SHADER
        </span>
        <span className="font-mono-tech text-[10px] text-[var(--teal)]">
          {activeMeta.hz}
        </span>
      </div>

      <div
        ref={containerRef}
        style={{ touchAction: "pan-y", contain: "layout paint style" }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
          stateRef.current.tx = nx;
          stateRef.current.ty = ny;
        }}
        onPointerLeave={() => {
          stateRef.current.tx = 0;
          stateRef.current.ty = 0;
        }}
        className="relative w-full h-56 sm:h-64 flex items-center justify-center overflow-hidden bg-[var(--surface)]"
      >
        {webglReady ? (
          <canvas
            ref={canvasRef}
            aria-label="Interactive OpenFOCI 10 Hz respiration WebGL shader orb"
            className="w-full h-full block"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 p-6 text-center">
            <div
              className="w-28 h-28 rounded-full border-2 border-[var(--flame)] flex items-center justify-center"
              style={{
                background:
                  "radial-gradient(circle, var(--aura-glow) 0%, var(--inset) 70%)",
              }}
            >
              <span className="font-mono-tech text-xs font-bold text-[var(--flame)]">
                {activeMeta.hz}
              </span>
            </div>
            <span className="font-mono-tech text-[11px] text-[var(--muted)]">
              {activeMeta.summary}
            </span>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono-tech text-[10px] text-[var(--muted)]">
          <span>{qualityTier === "low" ? "ANALYTIC TIER // LOW-POWER" : "GLSL 22-STEP // POINTER REACTIVE"}</span>
          <span className="text-[var(--amber)]">{activeMeta.summary}</span>
        </div>
      </div>

      {/* State Selector Pills */}
      <div
        role="group"
        aria-label="Mind Orb telemetry mode"
        className="grid grid-cols-3 border-t border-[var(--grid)] bg-[var(--grid)] gap-[1px]"
      >
        {ORB_MODES.map((m) => {
          const active = mode === m.id;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(m.id)}
              className={`font-mono-tech text-[10px] uppercase tracking-wider py-2.5 px-2 min-h-[38px] transition-colors ${
                active
                  ? "bg-[var(--elevated)] text-[var(--flame)] font-bold"
                  : "bg-[var(--inset)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {m.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
