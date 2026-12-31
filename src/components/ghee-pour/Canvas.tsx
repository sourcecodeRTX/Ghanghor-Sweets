"use client";
import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import { gheeConfig as cfg } from "./gheeConfig";

type Props = { progress: MotionValue<number>; fallback: () => void };

const vertexSource = `#version 300 es
in vec2 aPos;
out vec2 tex;
void main() {
  tex = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const fragmentSource = `#version 300 es
precision highp float;
in vec2 tex;
out vec4 fragColor;
uniform float progress, clock, ratio;
float square(float a) { return a * a; }
void main() {
  vec2 p = vec2((tex.x - 0.5) * ratio, 1.0 - tex.y);
  float t = clock * 3.6;
  float len = smoothstep(0.12, 0.42, progress);
  float y = p.y - 0.295;
  float wave = sin(27.0 * y - t) + 0.35 * sin(51.0 * y - 1.8 * t);
  float x = p.x + 0.0025 * wave * smoothstep(0.0, 0.1, y);
  float width = 0.009 + 0.008 * exp(-max(y, 0.0) * 16.0) + 0.001 * wave;
  float u = x / width;
  float fresnel = pow(1.0 - sqrt(max(0.0, 1.0 - u * u)), 2.0);
  vec3 amber = vec3(0.71, 0.34, 0.045), honey = vec3(1.0, 0.73, 0.22), sun = vec3(1.0, 0.93, 0.68);
  vec3 color = mix(amber, honey, 0.52 + 0.35 * sin(4.0 * u + wave * 0.43));
  color += 0.74 * sun * exp(-square((u + 0.46 + 0.12 * wave) * 8.0)) + 0.35 * fresnel * honey;
  float a = (1.0 - smoothstep(0.86, 1.03, abs(u))) * smoothstep(-0.012, 0.0, y) * (1.0 - smoothstep(0.435 * len, 0.435 * len + 0.01, y)) * step(0.001, len);
  float g = exp(-abs(x) * 38.0) * smoothstep(-0.03, 0.0, y) * (1.0 - smoothstep(0.43 * len, 0.43 * len + 0.06, y));
  float r = length((p - vec2(0.0, 0.73)) * vec2(1.0, 4.0));
  float ring = pow(max(0.0, cos(r * 65.0 - t)), 13.0) * (1.0 - smoothstep(0.02, 0.29, r)) * smoothstep(0.40, 0.45, progress);
  float droplet = length(vec2(x * 1.4, y - 0.435 * len));
  float drop = 1.0 - smoothstep(0.010, 0.015, droplet);
  for (int i = 0; i < 3; i++) {
    float d = fract(clock * 0.65 + float(i) * 0.33);
    drop += 1.0 - smoothstep(0.002, 0.004, length(vec2(x + 0.017 * sin(d * 3.0 + float(i) * 4.0), (y - 0.43 * len * d * d) * 0.55)));
  }
  color = mix(color, sun, clamp(drop + ring, 0.0, 1.0) * 0.75);
  float alpha = clamp(a + drop + 0.35 * g + ring, 0.0, 1.0)
    * smoothstep(0.11, 0.15, progress)
    * (1.0 - smoothstep(0.46, 0.56, progress));
  fragColor = vec4(color * alpha, alpha);
}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function Canvas({ progress, fallback }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let dirty = true;
    let dead = false;
    let frame = 0;
    let visible = false;
    let dispose = () => {};
    let render = () => {};

    const fit = () => {
      dirty = true;
      const d = Math.min(devicePixelRatio || 1, innerWidth < 768 ? 1 : 1.25);
      el.width = Math.max(1, Math.round(el.clientWidth * d));
      el.height = Math.max(1, Math.round(el.clientHeight * d));
    };

    const setHidden = (hidden: boolean) => {
      el.style.opacity = hidden ? "0" : "1";
      el.style.visibility = hidden ? "hidden" : "visible";
    };

    const loop = () => {
      if (dead || !visible || document.hidden) return;
      try {
        render();
      } catch {
        setHidden(true);
        fallback();
        return;
      }
      frame = requestAnimationFrame(loop);
    };

    const restart = () => {
      cancelAnimationFrame(frame);
      loop();
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setHidden(true);
      fallback();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });

    setHidden(true);
    fit();

    if (cfg.USE_FRAME_SEQUENCE) {
      const ctx = el.getContext("2d");
      if (!ctx) {
        fallback();
        return;
      }
      const cache = new Map<number, HTMLImageElement>();
      let shown = -1;
      setHidden(false);
      render = () => {
        const i = Math.min(
          cfg.FRAME_COUNT,
          Math.max(1, 1 + Math.round(progress.get() * (cfg.FRAME_COUNT - 1))),
        );
        for (
          let j = Math.max(1, i - 2);
          j <= Math.min(cfg.FRAME_COUNT, i + 3);
          j++
        ) {
          if (cache.has(j)) continue;
          const img = new Image();
          img.onerror = () => {
            if (!dead) fallback();
          };
          img.src = cfg.FRAME_PATH + String(j).padStart(4, "0") + ".webp";
          cache.set(j, img);
        }
        cache.forEach((_, j) => {
          if (Math.abs(j - i) > 5) cache.delete(j);
        });
        const img = cache.get(i)!;
        if (img.naturalWidth && img.complete && (dirty || shown !== i)) {
          const scale = Math.min(
            el.width / img.naturalWidth,
            el.height / img.naturalHeight,
          );
          const w = img.naturalWidth * scale;
          const h = img.naturalHeight * scale;
          ctx.clearRect(0, 0, el.width, el.height);
          ctx.drawImage(img, (el.width - w) / 2, (el.height - h) / 2, w, h);
          shown = i;
          dirty = false;
        }
      };
    } else {
      const gl = el.getContext("webgl2", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: true,
        depth: false,
        stencil: false,
      });
      if (!gl || gl.isContextLost()) {
        fallback();
        return;
      }

      const vs = compile(gl, gl.VERTEX_SHADER, vertexSource);
      const fs = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
      const program = gl.createProgram();
      if (!vs || !fs || !program) {
        if (vs) gl.deleteShader(vs);
        if (fs) gl.deleteShader(fs);
        if (program) gl.deleteProgram(program);
        fallback();
        return;
      }

      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        gl.deleteProgram(program);
        fallback();
        return;
      }

      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW,
      );

      const locPos = gl.getAttribLocation(program, "aPos");
      const locProgress = gl.getUniformLocation(program, "progress");
      const locClock = gl.getUniformLocation(program, "clock");
      const locRatio = gl.getUniformLocation(program, "ratio");

      gl.enableVertexAttribArray(locPos);
      gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);
      gl.useProgram(program);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      let wasActive = false;
      render = () => {
        if (gl.isContextLost()) {
          setHidden(true);
          fallback();
          return;
        }
        const p = progress.get();
        const inActiveRange = p >= 0.095 && p <= 0.58;
        if (!inActiveRange) {
          if (wasActive || dirty) {
            gl.viewport(0, 0, el.width, el.height);
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            setHidden(true);
            wasActive = false;
            dirty = false;
          }
          return;
        }

        if (!wasActive) {
          setHidden(false);
          wasActive = true;
        }

        gl.viewport(0, 0, el.width, el.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(locProgress, p);
        gl.uniform1f(locClock, performance.now() / 1000);
        gl.uniform1f(locRatio, el.width / el.height);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        dirty = false;
      };

      dispose = () => {
        gl.deleteBuffer(buffer);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        gl.deleteProgram(program);
      };
    }

    observer.observe(el);
    el.addEventListener("webglcontextlost", onContextLost);
    window.addEventListener("resize", fit);
    document.addEventListener("visibilitychange", restart);

    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      dispose();
      observer.disconnect();
      window.removeEventListener("resize", fit);
      el.removeEventListener("webglcontextlost", onContextLost);
      document.removeEventListener("visibilitychange", restart);
    };
  }, [progress, fallback]);

  return (
    <canvas
      ref={ref}
      aria-hidden
      style={{
        background: "transparent",
        pointerEvents: "none",
        opacity: 0,
        visibility: "hidden",
        mixBlendMode: cfg.USE_FRAME_SEQUENCE ? "normal" : "screen",
      }}
    />
  );
}
