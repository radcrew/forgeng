import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  Group,
  Mesh,
  MeshStandardMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  PointLight,
  Points,
  PointsMaterial,
  Scene,
  type Texture,
  WebGLRenderer,
  Timer,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

import { BLUE_STEEL, canDraw3D, clamp, glowColor, glowStrength, mix, RAW_STEEL, studioLight } from "./metal";
import { markGeometry } from "./shapes";

/*
 * The forge in the home page hero, drawn with WebGL.
 *
 * As the visitor scrolls through the stage, a raw bar of metal is heated,
 * struck into the Forgeng mark, quenched in a cloud of steam, and tempered
 * until it settles in the brand's steel blue. The heat follows the scroll
 * exactly, so scrolling back up reverses it. The four moments also light the
 * matching step labels, which are plain text in the page.
 */

const easeOutBack = (t: number) => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2;

/** Where each of the four moments happens, as a share of the stage scroll. */
const MOMENTS = [0.16, 0.38, 0.6, 0.82];
const [HEAT, HAMMER, QUENCH, TEMPER] = MOMENTS;

/** The heat of the metal along the scroll, from 0 (cold) to 1 (white hot). */
const HEAT_CURVE: [number, number][] = [
  [0, 0.5],
  [HEAT, 1],
  [HAMMER + 0.08, 0.95],
  [QUENCH, 0.85],
  [QUENCH + 0.1, 0.1],
  [TEMPER, 0.12],
  [TEMPER + 0.05, 0.4],
  [1, 0],
];

function heatAt(progress: number) {
  for (let index = 1; index < HEAT_CURVE.length; index++) {
    const [x1, y1] = HEAT_CURVE[index];
    const [x0, y0] = HEAT_CURVE[index - 1];
    if (progress <= x1) return mix(y0, y1, (progress - x0) / (x1 - x0));
  }
  return 0;
}

/** A round dot that fades at its edge. Sparks use a firm core, and steam a soft one. */
function dotTexture(core: number): Texture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const context = canvas.getContext("2d")!;
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, `rgba(255,255,255,${core})`);
  gradient.addColorStop(0.35, `rgba(255,255,255,${core * 0.6})`);
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  return new CanvasTexture(canvas);
}

/** A pool of short-lived particles, such as sparks or steam. */
class Particles {
  readonly points: Points<BufferGeometry, PointsMaterial>;
  private readonly position: Float32Array;
  private readonly color: Float32Array;
  private readonly velocity: Float32Array;
  private readonly life: Float32Array;
  private readonly age: Float32Array;
  private next = 0;

  constructor(
    private readonly count: number,
    material: PointsMaterial,
    private readonly gravity: number,
    private readonly colorAt: (age: number, target: Color) => Color,
  ) {
    this.position = new Float32Array(count * 3);
    this.color = new Float32Array(count * 3);
    this.velocity = new Float32Array(count * 3);
    this.life = new Float32Array(count);
    this.age = new Float32Array(count).fill(1);
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(this.position, 3));
    geometry.setAttribute("color", new BufferAttribute(this.color, 3));
    this.points = new Points(geometry, material);
    this.points.frustumCulled = false;
  }

  /** Sends out particles from a point, in a cone that opens upward. */
  burst(amount: number, x: number, y: number, speed: number, spread: number, life: number) {
    for (let n = 0; n < amount; n++) {
      const index = this.next;
      this.next = (this.next + 1) % this.count;
      const angle = Math.PI / 2 + (Math.random() - 0.5) * spread;
      const force = speed * (0.45 + Math.random() * 0.75);
      this.position.set([x + (Math.random() - 0.5) * 0.6, y, (Math.random() - 0.5) * 0.4], index * 3);
      this.velocity.set([Math.cos(angle) * force, Math.sin(angle) * force, (Math.random() - 0.5) * force * 0.6], index * 3);
      this.life[index] = life * (0.6 + Math.random() * 0.8);
      this.age[index] = 0;
    }
  }

  update(delta: number) {
    const tint = new Color();
    for (let index = 0; index < this.count; index++) {
      const i3 = index * 3;
      if (this.age[index] >= 1) {
        // A finished particle is parked far below the view.
        this.position[i3 + 1] = -1000;
        continue;
      }
      this.age[index] = Math.min(1, this.age[index] + delta / this.life[index]);
      this.velocity[i3 + 1] -= this.gravity * delta;
      this.position[i3] += this.velocity[i3] * delta;
      this.position[i3 + 1] += this.velocity[i3 + 1] * delta;
      this.position[i3 + 2] += this.velocity[i3 + 2] * delta;
      this.colorAt(this.age[index], tint).toArray(this.color, i3);
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.color.needsUpdate = true;
  }
}

export interface Forge {
  destroy(): void;
}

/**
 * Starts the forge. `stage` is the tall section the visitor scrolls through,
 * and `steps` are the four labels it lights. Returns null when the browser
 * cannot draw WebGL.
 */
export function createForge(stage: HTMLElement, canvas: HTMLCanvasElement, steps: HTMLElement[]): Forge | null {
  if (!canDraw3D()) return null;
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, failIfMajorPerformanceCaveat: true });
  } catch {
    return null;
  }
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = NeutralToneMapping;

  const scene = new Scene();
  const light = studioLight(renderer);
  scene.environment = light.texture;
  scene.environmentIntensity = 0.55;

  const camera = new PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0.3, 11);
  camera.lookAt(0, 0, 0);

  // The flash of each strike, just above the metal.
  const flash = new PointLight(0xffb15c, 0, 14, 1.6);
  flash.position.set(0, 2.2, 2.5);
  scene.add(flash);

  const piece = new Group();
  scene.add(piece);

  const material = new MeshStandardMaterial({ color: RAW_STEEL, metalness: 0.75, roughness: 0.32 });
  const billet = new Mesh(new RoundedBoxGeometry(3.1, 0.82, 1, 4, 0.16), material);
  const mark = new Mesh(markGeometry(), material);
  piece.add(billet, mark);

  const dot = dotTexture(1);
  const puff = dotTexture(0.35);
  const sparks = new Particles(
    260,
    new PointsMaterial({ size: 0.11, map: dot, vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending }),
    7,
    (age, target) => glowColor(1 - age * 0.9, target).multiplyScalar(1 - age),
  );
  const steam = new Particles(
    120,
    new PointsMaterial({ size: 2.2, map: puff, vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending }),
    -1.2,
    // Steam fades in and out. Black adds no light, so it disappears.
    (age, target) => target.setScalar(0.16 * Math.sin(Math.PI * age)),
  );
  scene.add(sparks.points, steam.points);

  const stillness = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let pointerX = 0;
  let pointerY = 0;
  const onPointerMove = (event: PointerEvent) => {
    pointerX = (event.clientX / window.innerWidth) * 2 - 1;
    pointerY = (event.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  let fit = 1;
  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    // Fit the mark, which is about 5 units wide and 3.4 tall, inside the canvas.
    const visibleHeight = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    fit = Math.min((0.78 * visibleHeight * camera.aspect) / 5, (0.72 * visibleHeight) / 3.4);
  };
  // The observer calls back after `render` below exists. With reduced motion
  // the scene is drawn only here, so a new size is drawn again.
  const observer = new ResizeObserver(() => {
    resize();
    if (stillness) render();
  });
  observer.observe(canvas);
  resize();

  const timer = new Timer();
  const glow = new Color();
  let progress = stillness ? 1 : 0;
  let last = progress;
  let impact = 0;
  let form = progress >= HAMMER ? 1 : 0;
  let frame = 0;

  const render = (timestamp?: number) => {
    // With reduced motion the scene never changes, so it is drawn once and
    // on resize instead of every frame.
    if (!stillness) frame = requestAnimationFrame(render);
    timer.update(timestamp);
    const delta = Math.min(0.05, timer.getDelta());
    const time = timer.getElapsed();
    const rect = stage.getBoundingClientRect();
    if (!stillness && (rect.bottom < 0 || rect.top > window.innerHeight || document.hidden)) return;

    // How far the visitor has scrolled through the stage, from 0 to 1.
    const target = stillness ? 1 : clamp(-rect.top / Math.max(1, rect.height - window.innerHeight));
    progress += (target - progress) * (stillness ? 1 : 0.14);

    // Each moment fires once when it is passed going down.
    if (!stillness) {
      for (const moment of MOMENTS) {
        if (last < moment && progress >= moment) {
          if (moment === QUENCH) steam.burst(110, 0, -0.4, 1.8, 2.4, 3);
          else {
            impact = moment === TEMPER ? 0.55 : 1;
            sparks.burst(moment === HAMMER ? 160 : 70, 0, 0.7, moment === HAMMER ? 7.5 : 5, 2.2, 1.1);
          }
        }
      }
    }
    last = progress;

    const heat = heatAt(progress);
    stage.style.setProperty("--heat", heat.toFixed(3));
    stage.style.setProperty("--forge-progress", progress.toFixed(3));
    steps.forEach((step, index) => {
      step.dataset.on = progress >= MOMENTS[index] - 0.01 ? "true" : "false";
    });

    // The bar is struck into the mark at the hammer moment.
    const formed = progress >= HAMMER ? 1 : 0;
    form += (formed - form) * (stillness ? 1 : Math.min(1, delta * 5));
    billet.visible = form < 0.98;
    mark.visible = form > 0.02;
    billet.scale.set(1 + 0.35 * form, Math.max(0.01, 1 - form), 1 + 0.2 * form);
    const grow = easeOutBack(clamp(form));
    mark.scale.set(mix(1.4, 1, grow), mix(0.15, 1, grow), 1);

    glowColor(heat, glow);
    material.emissive.copy(glow);
    material.emissiveIntensity = glowStrength(heat);
    material.color.copy(RAW_STEEL).lerp(BLUE_STEEL, clamp((progress - TEMPER) / (1 - TEMPER)));

    impact *= Math.exp(-delta * 7);
    flash.intensity = 70 * impact;
    const squash = 0.16 * impact;
    piece.scale.set(fit * (1 + squash * 0.6), fit * (1 - squash), fit);
    piece.position.y = stillness ? 0 : Math.sin(time * 0.8) * 0.05;
    piece.rotation.set(
      0.1 + (stillness ? 0 : pointerY * 0.12),
      stillness ? -0.18 : Math.sin(time * 0.35) * 0.28 + pointerX * 0.3,
      0,
    );
    camera.position.x = stillness ? 0 : (Math.random() - 0.5) * 0.08 * impact;

    sparks.update(delta);
    steam.update(delta);
    renderer.render(scene, camera);
  };
  render();

  return {
    destroy() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      for (const object of [billet, mark, sparks.points, steam.points]) {
        object.geometry.dispose();
        (Array.isArray(object.material) ? object.material : [object.material]).forEach((item) => item.dispose());
      }
      dot.dispose();
      puff.dispose();
      light.dispose();
      renderer.dispose();
      // Give the WebGL context back now, not at garbage collection, so visits
      // back and forth never reach the browser's limit of live contexts.
      renderer.forceContextLoss();
    },
  };
}
