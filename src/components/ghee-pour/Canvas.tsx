"use client";
import { useEffect, useRef } from "react";
import type { MotionValue } from "motion/react";
import { gheeConfig as cfg } from "./gheeConfig";
type Props = { progress: MotionValue<number>; fallback: () => void };
const fragment = `
varying vec2 tex;
uniform float progress,clock,ratio;
float square(float a){return a*a;}
void main(){
 vec2 p=vec2((tex.x-.5)*ratio,1.-tex.y);
 float t=clock*3.6;
 float len=smoothstep(.12,.42,progress);
 float y=p.y-.295;
 float wave=sin(27.*y-t)+.35*sin(51.*y-1.8*t);
 float x=p.x+.0025*wave*smoothstep(0.,.1,y);
 float width=.009+.008*exp(-max(y,0.)*16.)+.001*wave;
 float u=x/width;
 float fresnel=pow(1.-sqrt(max(0.,1.-u*u)),2.);
 vec3 amber=vec3(.71,.34,.045), honey=vec3(1.,.73,.22), sun=vec3(1.,.93,.68);
 vec3 color=mix(amber,honey,.52+.35*sin(4.*u+wave*.43));
 color+=.74*sun*exp(-square((u+.46+.12*wave)*8.))+.35*fresnel*honey;
 float a=(1.-smoothstep(.86,1.03,abs(u)))*smoothstep(-.012,0.,y)*(1.-smoothstep(.435*len,.435*len+.01,y))*step(.001,len);
 float g=exp(-abs(x)*38.)*smoothstep(-.03,0.,y)*(1.-smoothstep(.43*len,.43*len+.06,y));
 float r=length((p-vec2(0.,.73))*vec2(1.,4.));
 float ring=pow(max(0.,cos(r*65.-t)),13.)*(1.-smoothstep(.02,.29,r))*smoothstep(.40,.45,progress);
 float droplet=length(vec2(x*1.4,y-.435*len));
 float drop=1.-smoothstep(.010,.015,droplet);
 for(int i=0;i<3;i++){
 float d=fract(clock*.65+float(i)*.33);
 drop+=1.-smoothstep(.002,.004,length(vec2(x+.017*sin(d*3.+float(i)*4.),(y-.43*len*d*d)*.55)));
 }
 color=mix(color,sun,clamp(drop+ring,0.,1.)*.75);
 gl_FragColor=vec4(color,clamp(a+drop+.35*g+ring,0.,1.)*smoothstep(.11,.15,progress)*(1.-smoothstep(.46,.56,progress)));
}`;
export default function Canvas({ progress, fallback }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = ref.current!;
    let dirty = true,
      dead = false,
      frame = 0,
      visible = false,
      dispose = () => {},
      render = () => {};
    const fit = () => {
      dirty = true;
      const d = Math.min(devicePixelRatio, innerWidth < 768 ? 1 : 1.25);
      el.width = Math.max(1, Math.round(el.clientWidth * d));
      el.height = Math.max(1, Math.round(el.clientHeight * d));
    };
    const loop = () => {
      if (dead || !visible || document.hidden) return;
      try {
        render();
      } catch {
        fallback();
        return;
      }
      frame = requestAnimationFrame(loop);
    };
    const restart = () => {
      cancelAnimationFrame(frame);
      loop();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    async function init() {
      fit();
      if (cfg.USE_FRAME_SEQUENCE) {
        const ctx = el.getContext("2d");
        if (!ctx) return fallback();
        const cache = new Map<number, HTMLImageElement>();
        let shown = -1;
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
            const w = img.naturalWidth * scale,
              h = img.naturalHeight * scale;
            ctx.clearRect(0, 0, el.width, el.height);
            ctx.drawImage(img, (el.width - w) / 2, (el.height - h) / 2, w, h);
            shown = i;
            dirty = false;
          }
        };
      } else {
        const context = el.getContext("webgl2", {
          alpha: true,
          premultipliedAlpha: false,
        });
        if (!context) return fallback();
        const THREE = await import("three");
        if (dead) return;
        const renderer = new THREE.WebGLRenderer({
          canvas: el,
          context,
          alpha: true,
          premultipliedAlpha: false,
        });
        renderer.debug.onShaderError = fallback;
        const uniforms = {
          progress: { value: 0 },
          clock: { value: 0 },
          ratio: { value: 1 },
        };
        const mat = new THREE.ShaderMaterial({
          uniforms,
          vertexShader:
            "varying vec2 tex;void main(){tex=uv;gl_Position=vec4(position.xy,0.,1.);}",
          fragmentShader: fragment,
          transparent: true,
        });
        const geo = new THREE.PlaneGeometry(2, 2);
        const scene = new THREE.Scene(),
          camera = new THREE.Camera();
        scene.add(new THREE.Mesh(geo, mat));
        let last = -1;
        render = () => {
          const p = progress.get();
          const inActiveRange = p >= 0.08 && p <= 0.6;
          if (!dirty && last === p && !inActiveRange) return;
          dirty = false;
          last = p;
          if (!inActiveRange && p < 0.08) {
            renderer.clear();
            return;
          }
          uniforms.progress.value = p;
          uniforms.clock.value = performance.now() / 1000;
          uniforms.ratio.value = el.width / el.height;
          renderer.setViewport(0, 0, el.width, el.height);
          renderer.render(scene, camera);
        };
        dispose = () => {
          geo.dispose();
          mat.dispose();
          renderer.dispose();
        };
      }
      if (!dead) observer.observe(el);
    }
    init().catch(() => {
      if (!dead) fallback();
    });
    el.addEventListener("webglcontextlost", fallback);
    window.addEventListener("resize", fit);
    document.addEventListener("visibilitychange", restart);
    return () => {
      dead = true;
      cancelAnimationFrame(frame);
      dispose();
      observer.disconnect();
      window.removeEventListener("resize", fit);
      el.removeEventListener("webglcontextlost", fallback);
      document.removeEventListener("visibilitychange", restart);
    };
  }, [progress, fallback]);
  return <canvas ref={ref} aria-hidden />;
}
