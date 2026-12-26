import { Color, PMREMGenerator, type Texture, type WebGLRenderer } from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// The look of metal in the forge, shared by the hero forge and the forged
// objects, so every piece of steel on the site heats and cools the same way.

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** The glow of hot metal: dark red, then orange, then a bright gold. */
const GLOW_STOPS = ["#000000", "#3a0802", "#8a1c06", "#d9380b", "#f8681a", "#ff9a2e", "#ffc35a"].map(
  (hex) => new Color(hex),
);

/** Writes the glow color of metal at a heat from 0 (cold) to 1 (hottest) into `target`. */
export function glowColor(heat: number, target: Color) {
  const position = clamp(heat) * (GLOW_STOPS.length - 1);
  const index = Math.min(Math.floor(position), GLOW_STOPS.length - 2);
  return target.copy(GLOW_STOPS[index]).lerp(GLOW_STOPS[index + 1], position - index);
}

/**
 * How strongly hot metal glows. It fades fast as the metal cools, so cooled
 * steel looks dark, and it never washes out the shading of the faces.
 */
export const glowStrength = (heat: number) => 1.5 * clamp(heat) ** 1.6;

/** Steel before it is finished, and the steel blue of the Forgeng mark. */
export const RAW_STEEL = new Color("#3a3c40");
export const BLUE_STEEL = new Color("#3f63c4");

/** Polished steel with a hint of the brand blue, for the forged objects on the page. */
export const FORGED_STEEL = new Color("#7d8fb3");

/**
 * Asks the browser quietly whether it can draw 3D at a good speed. three.js
 * prints an error when it cannot, so the engines ask first and simply draw
 * nothing when the answer is no.
 */
export function canDraw3D() {
  const context = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return context !== null;
}

/** A soft studio light that metal can reflect, so steel looks like steel. */
export function studioLight(renderer: WebGLRenderer): { texture: Texture; dispose(): void } {
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const texture = pmrem.fromScene(room, 0.04).texture;
  // The room is only needed to bake the light, so it is freed right away.
  room.dispose();
  return {
    texture,
    dispose() {
      texture.dispose();
      pmrem.dispose();
    },
  };
}
