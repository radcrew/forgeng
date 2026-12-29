import {
  Camera,
  HalfFloatType,
  LinearFilter,
  Mesh,
  PlaneGeometry,
  RGBAFormat,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";

const VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`;

// A small liquid simulation. Each pixel keeps a velocity (x, y) and a
// pressure (z). Every frame the field carries itself along, spreads out,
// pushes away from high pressure, and slowly calms down, while a gentle
// current keeps it moving. It is never drawn: it only bends the silk below.
const FLUID = /* glsl */ `
precision highp float;
uniform sampler2D uState;
uniform vec2 uSize;
uniform float uTime;
uniform float uStart;
varying vec2 vUv;

vec4 at(vec2 pixel) {
  return texture2D(uState, fract(pixel / uSize));
}

void main() {
  vec2 pixel = vUv * uSize;
  if (uStart > 0.5) {
    // A calm field with a soft push in the middle, so the first frames already flow.
    vec2 center = pixel - 0.5 * uSize;
    float push = exp(-dot(center, center) / (0.08 * uSize.x * uSize.x));
    gl_FragColor = vec4(0.2 * push, -0.1 * push, 0.0, 0.0);
    return;
  }

  // Follow the flow backwards in small steps, so fast parts stay smooth.
  vec2 from = pixel;
  for (int i = 0; i < 6; i++) {
    from -= 0.9 * at(from).xy;
  }

  vec4 here = at(from);
  vec4 right = at(from + vec2(1.0, 0.0));
  vec4 left = at(from - vec2(1.0, 0.0));
  vec4 up = at(from + vec2(0.0, 1.0));
  vec4 down = at(from - vec2(0.0, 1.0));
  vec4 around = 0.25 * (right + left + up + down);

  // Spread a little speed and a lot of pressure to the neighbours.
  vec4 next = vec4(mix(here.xy, around.xy, 0.15), mix(here.z, around.z, 0.95), 0.0);
  // Flow that spreads out lowers the pressure, and flow that meets raises it.
  next.z -= 0.04 * ((right.x - left.x) + (up.y - down.y));
  // The flow moves away from high pressure.
  next.xy -= 0.05 * vec2(right.z - left.z, up.z - down.z);

  next.xy *= 0.992;
  next.z *= 0.975;

  // A slow, wide current, so the liquid never settles.
  vec2 wide = pixel * 0.0028;
  next.xy += 0.0024 * vec2(sin(uTime * 0.31 + wide.y) * cos(uTime * 0.17 - wide.x), cos(uTime * 0.23 + wide.x * 1.3));

  gl_FragColor = clamp(next, -0.45, 0.45);
}`;

// The silk. Sine waves are folded through each other again and again, which
// makes long ribbons. The ribbons are treated as the surface of a cloth and lit
// from the top left: slopes that face away get a soft shade, and a sheen runs
// along the ridges, as on satin. The liquid bends the cloth as it flows.
const SILK = /* glsl */ `
precision highp float;
uniform sampler2D uFlow;
uniform vec2 uSize;
uniform float uTime;
uniform vec3 uBase;
uniform vec3 uLight;
uniform vec3 uWarm;
uniform vec3 uAccent;
varying vec2 vUv;

float grain(vec2 p) {
  return fract(sin(dot(p, vec2(41.31, 289.17))) * 9173.37);
}

vec2 fold(vec2 p, float t) {
  vec2 q = p;
  for (int i = 1; i < 7; i++) {
    float n = float(i);
    q.x += 0.62 / n * sin(n * q.y + t + 0.7 * n) + 0.2;
    q.y += 0.48 / n * cos(n * q.x - 0.8 * t + 1.3 * n) - 0.1;
  }
  return q;
}

float cloth(vec2 q) {
  return sin(q.x + 0.6 * q.y) + 0.35 * sin(1.7 * q.y - 0.4 * q.x);
}

void main() {
  vec2 pixel = vUv * uSize;
  float unit = 2.0 / min(uSize.x, uSize.y);
  vec2 p = (2.0 * pixel - uSize) * 0.5 * unit;
  p = p * 1.05 + 2.2 * texture2D(uFlow, vUv).xy;
  float t = uTime * 0.12;

  vec2 q = fold(p, t);
  float step = 3.0 * unit;
  float h = cloth(q);
  float hx = cloth(fold(p + vec2(step, 0.0), t));
  float hy = cloth(fold(p + vec2(0.0, step), t));
  vec3 normal = normalize(vec3((h - hx) / step, (h - hy) / step, 3.2));

  vec3 light = normalize(vec3(-0.45, 0.55, 0.7));
  float shade = clamp(dot(normal, light), 0.0, 1.0);
  float sheen = pow(clamp(dot(reflect(-light, normal), vec3(0.0, 0.0, 1.0)), 0.0, 1.0), 18.0);

  float tone = 0.5 + 0.5 * sin(q.x - 0.5 * q.y);
  vec3 color = mix(uBase, uWarm, smoothstep(0.15, 0.95, tone));
  color = mix(color, uAccent, smoothstep(0.7, 1.0, 0.5 + 0.5 * sin(q.y * 0.8 + q.x * 0.3 + 1.7)) * 0.35);
  color *= 0.9 + 0.12 * shade;
  color = mix(color, uLight, 0.12 + 0.8 * sheen);
  color += (grain(pixel + fract(uTime)) - 0.5) * 0.03;
  gl_FragColor = vec4(color, 1.0);
}`;

/** The four colors of the silk, as 0 to 1 RGB values. */
export interface SilkColors {
  base: [number, number, number];
  light: [number, number, number];
  warm: [number, number, number];
  accent: [number, number, number];
}

/** The simulation runs at a part of the canvas size: the liquid is smooth, so this is enough. */
const FLUID_SCALE = 0.25;

/**
 * Draws flowing silk on a canvas with three.js. Two buffers take turns:
 * each frame reads the liquid from one and writes the next step into the
 * other, then the silk is drawn with the newest liquid.
 */
export function createMeshGradient(canvas: HTMLCanvasElement, colors: SilkColors) {
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "low-power" });
  renderer.setPixelRatio(1);

  const target = () =>
    new WebGLRenderTarget(1, 1, {
      minFilter: LinearFilter,
      magFilter: LinearFilter,
      format: RGBAFormat,
      type: HalfFloatType,
      depthBuffer: false,
    });
  let read = target();
  let write = target();

  const fluidSize = new Vector2(1, 1);
  const canvasSize = new Vector2(1, 1);
  const fluid = new ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: FLUID,
    uniforms: { uState: { value: null }, uSize: { value: fluidSize }, uTime: { value: 0 }, uStart: { value: 1 } },
    depthTest: false,
    depthWrite: false,
  });
  const silk = new ShaderMaterial({
    vertexShader: VERTEX,
    fragmentShader: SILK,
    uniforms: {
      uFlow: { value: null },
      uSize: { value: canvasSize },
      uTime: { value: 0 },
      uBase: { value: colors.base },
      uLight: { value: colors.light },
      uWarm: { value: colors.warm },
      uAccent: { value: colors.accent },
    },
    depthTest: false,
    depthWrite: false,
  });

  const geometry = new PlaneGeometry(2, 2);
  const fluidMesh = new Mesh(geometry, fluid);
  const silkMesh = new Mesh(geometry, silk);
  const camera = new Camera();
  let steps = 0;

  const step = (seconds: number) => {
    fluid.uniforms.uState.value = read.texture;
    fluid.uniforms.uTime.value = seconds;
    fluid.uniforms.uStart.value = steps < 4 ? 1 : 0;
    renderer.setRenderTarget(write);
    renderer.render(fluidMesh, camera);
    [read, write] = [write, read];
    steps += 1;
  };

  return {
    /** Matches the canvas to its size on screen. The liquid starts again, which is not visible. */
    resize(width: number, height: number) {
      const w = Math.max(1, Math.round(width));
      const h = Math.max(1, Math.round(height));
      renderer.setSize(w, h, false);
      canvasSize.set(w, h);
      fluidSize.set(Math.ceil(w * FLUID_SCALE), Math.ceil(h * FLUID_SCALE));
      read.setSize(fluidSize.x, fluidSize.y);
      write.setSize(fluidSize.x, fluidSize.y);
      steps = 0;
    },
    /** Moves the liquid on by one step and draws the silk. */
    draw(seconds: number) {
      step(seconds);
      silk.uniforms.uFlow.value = read.texture;
      silk.uniforms.uTime.value = seconds;
      renderer.setRenderTarget(null);
      renderer.render(silkMesh, camera);
    },
    /** Runs the liquid for a while without drawing, so a still frame looks settled. */
    settle(seconds: number, count: number) {
      for (let i = 0; i < count; i++) step(seconds);
    },
    destroy() {
      read.dispose();
      write.dispose();
      fluid.dispose();
      silk.dispose();
      geometry.dispose();
      renderer.dispose();
    },
  };
}

export type MeshGradientEngine = ReturnType<typeof createMeshGradient>;
