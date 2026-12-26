import {
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  NeutralToneMapping,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
  Timer,
} from "three";

import { canDraw3D, FORGED_STEEL, glowColor, glowStrength, RAW_STEEL, studioLight } from "./metal";
import { type ForgedKind, forgedGeometry, isForgedKind } from "./shapes";

/*
 * Draws the forged objects of the public site, such as the hammer and the
 * key, with WebGL.
 *
 * The page holds an empty placeholder box for each object, rendered by the
 * Forged component. This engine draws the object in 3D on a see-through
 * canvas that covers the screen, exactly over its box. The first time a box
 * scrolls into view, its object arrives glowing hot and cools to steel blue,
 * as if it had just left the forge. After that it turns slowly with the
 * scroll, floats a little, and the camera leans toward the mouse.
 */

/** A narrow view from far away, so the objects look almost flat but still 3D. */
const FOV = 10;
const DISTANCE = 57.66;
const HALF_HEIGHT = Math.tan((FOV * Math.PI) / 360) * DISTANCE;

/**
 * How far each object turns, in radians, for every 1000 pixels it is away
 * from the middle of the screen. In the middle it rests at its best angle.
 */
const TUMBLE = new Vector3(0.15, 0.6, 0.08);

/** How long a hot object takes to cool, in seconds. */
const COOLING = 2.6;

/** The angle each object rests at, chosen so its form reads clearly. */
const POSES: Record<ForgedKind, [number, number, number]> = {
  mark: [0.08, -0.32, 0],
  anvil: [0.2, -0.32, 0],
  hammer: [0.18, -0.25, -0.5],
  ingot: [0.55, -0.5, 0.05],
  key: [0.35, -0.4, -0.5],
  tongs: [0.3, -0.35, -0.38],
};

interface Item {
  box: HTMLElement;
  mesh: Mesh<ReturnType<typeof forgedGeometry>, MeshStandardMaterial>;
  /** The largest side of the object, used to fit it to its box. */
  extent: number;
  pose: [number, number, number];
  /** Where the object is in its float, so objects do not move together. */
  phase: number;
  /** From 1 (just out of the fire) to 0 (cold). */
  heat: number;
  /** Whether the object has already arrived hot once. */
  arrived: boolean;
}

export interface ForgedEngine {
  /** Finds the placeholder boxes on the current page. Call it after each navigation. */
  scan(): void;
  destroy(): void;
}

/** Starts the engine. Returns null when the browser cannot draw WebGL. */
export function createForgedEngine(canvas: HTMLCanvasElement): ForgedEngine | null {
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
  scene.environmentIntensity = 1.1;
  scene.add(new HemisphereLight(0xfffff5, 0xf0e2c8, 0.5));
  const key = new DirectionalLight(0xffffff, 3.2);
  key.position.set(-7.5, 13, 6);
  scene.add(key);

  const camera = new PerspectiveCamera(FOV, 1, 0.1, DISTANCE * 2 + 20);
  camera.position.set(0, 0, DISTANCE);

  const stillness = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = window.matchMedia("(pointer: fine)");
  let pointerX = 0;
  let pointerY = 0;
  let pointerIn = false;
  const onPointerMove = (event: PointerEvent) => {
    pointerX = (event.clientX / window.innerWidth) * 2 - 1;
    pointerY = (event.clientY / window.innerHeight) * 2 - 1;
    pointerIn = true;
  };
  const onPointerLeave = () => {
    pointerIn = false;
  };

  const resize = () => {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight, false);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  };

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.documentElement.addEventListener("mouseleave", onPointerLeave);
  window.addEventListener("blur", onPointerLeave);
  window.addEventListener("resize", resize);
  resize();

  let items: Item[] = [];
  const clear = () => {
    for (const { mesh } of items) {
      scene.remove(mesh);
      mesh.geometry.dispose();
      mesh.material.dispose();
    }
    items = [];
  };

  const scan = () => {
    clear();
    document.querySelectorAll<HTMLElement>("[data-forged]").forEach((box, index) => {
      const kind = box.dataset.forged;
      if (!isForgedKind(kind)) return;
      const geometry = forgedGeometry(kind);
      geometry.computeBoundingBox();
      const size = geometry.boundingBox!.getSize(new Vector3());
      const material = new MeshStandardMaterial({ color: FORGED_STEEL, metalness: 0.9, roughness: 0.24 });
      const mesh = new Mesh(geometry, material);
      mesh.visible = false;
      scene.add(mesh);
      items.push({
        box,
        mesh,
        extent: Math.max(size.x, size.y, size.z),
        pose: POSES[kind],
        // The golden angle spreads the phases evenly.
        phase: (index * 2.399) % (Math.PI * 2),
        heat: 0,
        arrived: false,
      });
    });
  };

  const timer = new Timer();
  let frame = 0;

  const render = (timestamp?: number) => {
    frame = requestAnimationFrame(render);
    timer.update(timestamp);
    const delta = Math.min(0.05, timer.getDelta());
    if (document.hidden) return;

    const still = stillness.matches;
    const time = timer.getElapsed();
    const width = window.innerWidth;
    const height = window.innerHeight;
    const halfWidth = HALF_HEIGHT * (width / height);


    if (!pointerIn) {
      pointerX *= 0.94;
      pointerY *= 0.94;
    }
    const lean = DISTANCE / 16;
    const followsMouse = mouse.matches && !still;
    const cameraX = still ? 0 : followsMouse ? pointerX * 2 * lean : Math.sin(window.scrollY / 900) * 0.6 * lean;
    const cameraY = followsMouse ? -pointerY * 1.3 * lean : 0;
    camera.position.x += (cameraX - camera.position.x) * 0.06;
    camera.position.y += (cameraY - camera.position.y) * 0.06;
    camera.lookAt(0, 0, 0);

    let anyVisible = false;
    for (const item of items) {
      const rect = item.box.getBoundingClientRect();
      // Hidden boxes, such as on phones, and objects far off screen are skipped.
      if (rect.width === 0 || rect.bottom < -height / 2 || rect.top > height * 1.5) {
        item.mesh.visible = false;
        continue;
      }
      item.mesh.visible = true;
      anyVisible = true;

      // The object arrives hot the first time most of its box is on screen.
      if (!item.arrived && rect.top < height * 0.8 && rect.bottom > height * 0.1) {
        item.arrived = true;
        item.heat = still ? 0 : 1;
      }
      item.heat = Math.max(0, item.heat - delta / COOLING);
      const { material } = item.mesh;
      glowColor(item.heat, material.emissive);
      // Hot metal glows from inside and reflects less, but its faces still
      // catch the light, so the form stays readable while it cools.
      material.emissiveIntensity = 0.85 * glowStrength(item.heat);
      material.envMapIntensity = 1 - 0.6 * item.heat;
      material.metalness = 0.9 - 0.5 * item.heat;
      material.color.copy(FORGED_STEEL).lerp(RAW_STEEL, item.heat);

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const float = still ? 0 : Math.sin(time * 0.6 + item.phase) * 0.09;
      item.mesh.position.set(((centerX / width) * 2 - 1) * halfWidth, (1 - (centerY / height) * 2) * HALF_HEIGHT + float, 0);
      item.mesh.scale.setScalar(((rect.width / width) * halfWidth * 2) / item.extent);

      const [x, y, z] = item.pose;
      const spin = still ? 0 : (centerY - height / 2) / 1000;
      item.mesh.rotation.set(x + TUMBLE.x * spin, y + TUMBLE.y * spin, z + TUMBLE.z * spin);
    }

    // With nothing on screen, the canvas is hidden and nothing is drawn.
    canvas.style.visibility = anyVisible ? "visible" : "hidden";
    if (anyVisible) renderer.render(scene, camera);
  };
  render();

  return {
    scan,
    destroy() {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
      window.removeEventListener("resize", resize);
      clear();
      light.dispose();
      renderer.dispose();
      // Give the WebGL context back now, not at garbage collection.
      renderer.forceContextLoss();
    },
  };
}
