"use client";

import { useEffect, useRef } from "react";

import { cn } from "@utils";

const VERTEX = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}`;

// Soft noise is folded through itself twice (domain warping), so the colors
// flow like slow liquid metal. The colors are the forge tokens from globals.css.
const FRAGMENT = `
precision mediump float;
uniform vec2 uSize;
uniform float uTime;

const vec3 CREAM = vec3(1.0, 0.976, 0.910);
const vec3 AMBER = vec3(1.0, 0.773, 0.302);
const vec3 SKY = vec3(0.490, 0.722, 0.925);
const vec3 EMBER = vec3(0.941, 0.325, 0.110);

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 uv = gl_FragCoord.xy / min(uSize.x, uSize.y) * 1.3;
  float t = uTime * 0.035;
  vec2 q = vec2(fbm(uv + t), fbm(uv + vec2(5.2, 1.3) - t));
  vec2 r = vec2(fbm(uv + 2.0 * q + vec2(1.7, 9.2) + 1.5 * t), fbm(uv + 2.0 * q + vec2(8.3, 2.8) - 1.2 * t));
  float f = fbm(uv + 2.0 * r);

  vec3 color = CREAM;
  color = mix(color, AMBER, smoothstep(0.35, 0.75, f) * 0.7);
  color = mix(color, SKY, smoothstep(0.5, 0.85, r.x) * 0.4);
  color = mix(color, EMBER, smoothstep(0.55, 0.9, f * r.y * 1.7) * 0.22);
  // A fixed film grain, so the soft color does not band on wide screens.
  color += (hash(gl_FragCoord.xy) - 0.5) * 0.025;
  gl_FragColor = vec4(color, 1.0);
}`;

/** Sets up the shader on a canvas, and returns a function that draws one frame. */
function createRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "position");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const size = gl.getUniformLocation(program, "uSize");
  const time = gl.getUniformLocation(program, "uTime");

  return (seconds: number) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform1f(time, seconds);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

/**
 * An animated mesh gradient: soft forge colors that slowly flow behind a hero.
 * It pauses when it is off screen or the tab is hidden, draws at 30 frames a
 * second on phones, and shows one still frame when motion is reduced. Without
 * WebGL the canvas stays clear, and the glow behind it shows instead.
 */
export function MeshGradient({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const draw = createRenderer(element);
    if (!draw) return;

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = matchMedia("(max-width: 768px)").matches;
    const frameGap = phone ? 1000 / 30 : 0;
    // The gradient is soft, so one canvas pixel for each screen pixel is enough.
    const fit = () => {
      element.width = Math.max(1, Math.round(element.clientWidth));
      element.height = Math.max(1, Math.round(element.clientHeight));
    };

    let frame = 0;
    let last = 0;
    let visible = false;
    // Start partway through the flow, so the first frame is already shaped.
    const offset = 40;

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < frameGap) return;
      last = now;
      draw(offset + now / 1000);
    };
    const start = () => {
      if (still || frame || !visible || document.hidden) return;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const show = () => {
      fit();
      draw(offset + performance.now() / 1000);
      element.dataset.ready = "";
    };

    const resize = new ResizeObserver(show);
    resize.observe(element);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    view.observe(element);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    element.addEventListener("webglcontextlost", stop);

    return () => {
      stop();
      resize.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      element.removeEventListener("webglcontextlost", stop);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -z-10 opacity-0 transition-opacity duration-1000 data-ready:opacity-100",
        className,
      )}
    />
  );
}
