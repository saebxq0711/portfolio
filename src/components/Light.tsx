"use client";

import { useEffect, useRef } from "react";

// La luz de la página. Cada elemento con data-light es una pantalla encendida: el lienzo
// dibuja alrededor el resplandor con los colores reales de su imagen o de su video.
const W = 8, H = 5;

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
const FRAG = `precision highp float;
uniform vec2 R;uniform vec4 B;uniform sampler2D T;uniform float P,t,S,K;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);
 float o=length(max(abs(p-B.xy)-B.zw,0.));
 vec2 q4=(p-B.xy)/B.zw;vec2 u=q4/pow(1.+q4*q4*q4*q4,vec2(.25))*.5+.5;
 float s=.075+.16*min(o/R.y,.6);
 vec3 c=vec3(0);float q=0.;
 for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){float w=exp(-float(i*i+j*j)*.28);c+=w*texture2D(T,u+vec2(i,j)*s).rgb;q+=w;}
 c=pow(c/q,vec3(2.2));
 float l=dot(c,vec3(.2126,.7152,.0722));
 c=max(mix(vec3(l),c,1.55),0.);
 c/=1.+l/K;
 float z=.62+.76*n(p/R.y*2.4+vec2(t*.07,-t*.045));
 float f=exp(-o/(S*R.y))*P*z;
 vec3 g=pow(c*f,vec3(.4545));
 gl_FragColor=vec4(g+(h(gl_FragCoord.xy+fract(t))-.5)/170.,1.);
}`;

type Lamp = {
  el: HTMLElement; box: HTMLElement; imgs: HTMLImageElement[]; video: HTMLVideoElement | null;
  tex: WebGLTexture; cur: Float32Array; goal: Float32Array; bytes: Uint8Array; power: number; hero: boolean; which: number; shown: number;
};

const small = (src: string) => {
  const i = new Image();
  i.src = src.endsWith(".webp") ? `/_next/image?url=${encodeURIComponent(src)}&w=64&q=75` : src;
  return i;
};

export function Light() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    const pad = document.createElement("canvas");
    pad.width = W; pad.height = H;
    const ink = pad.getContext("2d", { willReadFrequently: true });
    if (!gl || !ink) return;

    const make = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, make(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, make(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(prog, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = Object.fromEntries(["R", "B", "P", "t", "S", "K"].map((k) => [k, gl.getUniformLocation(prog, k)]));
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);

    const lamps: Lamp[] = [...document.querySelectorAll<HTMLElement>("[data-light]")].map((el) => {
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
      for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
      return {
        el, box: el.closest<HTMLElement>("[data-fade]") ?? el, imgs: el.dataset.light!.split(" ").filter(Boolean).map(small),
        video: el.querySelector("video"), tex, cur: new Float32Array(W * H * 3), goal: new Float32Array(W * H * 3),
        bytes: new Uint8Array(W * H * 3), power: 0, hero: "hero" in el.dataset, which: 0, shown: -1,
      };
    });

    const read = (lamp: Lamp) => {
      const v = lamp.video;
      if (!lamp.imgs.length) { lamp.goal.fill(205); lamp.shown = lamp.which; return; }
      const src = v && !v.paused && v.readyState > 1 ? v : lamp.imgs[lamp.which];
      if (!src || (src instanceof HTMLImageElement && !(src.complete && src.naturalWidth))) return;
      ink.drawImage(src, 0, 0, W, H);
      const d = ink.getImageData(0, 0, W, H).data;
      for (let i = 0; i < W * H; i++) for (let k = 0; k < 3; k++) lamp.goal[i * 3 + k] = d[i * 4 + k];
      lamp.shown = lamp.which;
    };

    let k = 1;
    const size = () => {
      k = innerWidth < 800 ? 0.6 : 0.5;
      canvas.width = Math.round(innerWidth * k);
      canvas.height = Math.round(innerHeight * k);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    size();
    addEventListener("resize", size);

    const root = document.documentElement;
    const lost = () => { canvas.hidden = true; cancelAnimationFrame(raf); };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.hidden = false;
    let tint = [230, 230, 235], frame = 0, raf = 0, clock = 0, last = performance.now(), dark = false;
    let mx = 0, my = 0, sx = 0, sy = 0;
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; } };
    addEventListener("pointermove", move, { passive: true });

    const draw = (now: number) => {
      raf = still ? 0 : requestAnimationFrame(draw);
      const paused = "paused" in root.dataset;
      const dt = Math.min(now - last, 60); last = now;
      if (!paused) clock += dt / 1000;
      frame++;
      sx += (mx - sx) * 0.05; sy += (my - sy) * 0.05;
      const vw = innerWidth, vh = innerHeight;
      let best: Lamp | null = null, top = 0, any = false;
      gl.clearColor(0.0235, 0.0235, 0.0275, 1);
      const queue: [Lamp, DOMRect][] = [];
      for (const lamp of lamps) {
        const r = lamp.el.getBoundingClientRect();
        const near = r.bottom > -vh * 0.5 && r.top < vh * 1.5 && r.width > 0;
        const on = near && !("off" in lamp.el.dataset) ? +getComputedStyle(lamp.box).opacity : 0;
        const inside = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0)) / Math.min(r.height || 1, vh);
        const goal = on * Math.min(1, 0.25 + inside * 0.9);
        lamp.power = still ? goal : lamp.power + (goal - lamp.power) * 0.09;
        if (lamp.video) {
          const play = !paused && !still && on > 0.4 && inside > 0.35;
          if (play && lamp.video.paused) { lamp.video.play().catch(() => {}); lamp.video.dataset.live = ""; }
          else if (!play && !lamp.video.paused) lamp.video.pause();
        }
        if (!near || lamp.power < 0.004) continue;
        if (lamp.hero && lamp.imgs.length) lamp.which = Math.floor(clock / 4.2) % lamp.imgs.length;
        if ((frame + lamps.indexOf(lamp)) % 5 === 0 || lamp.shown !== lamp.which) read(lamp);
        const e = still ? 1 : lamp.hero ? 0.03 : 0.12;
        for (let i = 0; i < lamp.cur.length; i++) { lamp.cur[i] += (lamp.goal[i] - lamp.cur[i]) * e; lamp.bytes[i] = lamp.cur[i]; }
        const weight = lamp.power * Math.sqrt(r.width * r.height) * inside;
        if (weight > top) { top = weight; best = lamp; }
        queue.push([lamp, r]);
        any = true;
      }
      if (any || !dark) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform2f(u.R, canvas.width, canvas.height);
        gl.uniform1f(u.t, clock);
        for (const [lamp, r] of queue) {
          gl.bindTexture(gl.TEXTURE_2D, lamp.tex);
          gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, W, H, 0, gl.RGB, gl.UNSIGNED_BYTE, lamp.bytes);
          const px = lamp.hero ? -sx * vw * 0.12 : 0, py = lamp.hero ? -sy * vh * 0.1 : 0;
          gl.uniform4f(u.B, (r.left + r.width / 2 + px) * k, (r.top + r.height / 2 + py) * k, (r.width / 2) * k, (r.height / 2) * k);
          const mini = lamp.el.classList.contains("tile");
          gl.uniform1f(u.P, lamp.power * (lamp.hero ? 1.3 : mini ? 0.34 : 0.72));
          gl.uniform1f(u.S, lamp.hero ? 0.13 : mini ? 0.035 : 0.11);
          gl.uniform1f(u.K, lamp.hero ? 0.14 : 0.15);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        }
        dark = !any;
      }
      if (best && frame % 4 === 0) {
        const c = [0, 0, 0];
        for (let i = 0; i < best.cur.length; i++) c[i % 3] += best.cur[i];
        const m = Math.max(...c, 1), lo = Math.min(...c);
        // Tinte claro y legible sobre negro: conserva el tono y sube el brillo.
        const aim = c.map((x) => 150 + 105 * ((x - lo) / Math.max(m - lo, m * 0.12)));
        tint = tint.map((x, i) => x + (aim[i] - x) * (still ? 1 : 0.1));
        root.style.setProperty("--light", tint.map((x) => Math.round(Math.min(255, x))).join(" "));
      }
    };
    raf = requestAnimationFrame(draw);

    const again = () => { last = performance.now(); raf = requestAnimationFrame(draw); };
    const timers = still ? [300, 1200, 3000].map((ms) => setTimeout(again, ms)) : [];
    if (still) addEventListener("scroll", again, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      canvas.removeEventListener("webglcontextlost", lost);
      removeEventListener("resize", size);
      removeEventListener("pointermove", move);
      removeEventListener("scroll", again);
    };
  }, []);

  return <canvas ref={ref} className="light" aria-hidden="true" hidden />;
}
